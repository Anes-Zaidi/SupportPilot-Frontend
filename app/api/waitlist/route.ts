import logger from "@/app/core/logger";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { ApiResponse } from "@/app/lib/api/response";

// Zod schema for waitlist validation
const WaitlistSchema = z.object({
  email: z.string().email("Invalid email format"),
  name: z
    .string()
    .min(1, "Name is required")
    .min(2, "Name must be at least 2 characters"),
  businessType: z.string().optional(),
  expectedConversations: z.string().optional(),
});

type WaitlistSubmission = z.infer<typeof WaitlistSchema>;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate with Zod
    const validationResult = WaitlistSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(ApiResponse.error("error.validation_failed"), {
        status: 400,
      });
    }

    // Check if email already exists
    const { data: existingData } = await PrivateSupabaseClient.from("waitlist")
      .select("*")
      .eq("email", validationResult.data.email);
    if (existingData && existingData.length > 0) {
      return NextResponse.json(ApiResponse.error("error.email_already_exists"), {
        status: 400,
      });
    }

    const validatedData = validationResult.data;

    const dataToInsert = {
      email: validatedData.email,
      name: validatedData.name,
      business_type: validatedData.businessType || "",
      expected_conversations: validatedData.expectedConversations || "",
    };

    logger.info("Data to insert:", dataToInsert);

    const { data, error } = await PrivateSupabaseClient.from("waitlist").insert(
      dataToInsert
    );

    if (error) {
      logger.error("Error inserting data:", error);
      logger.debug("Error this data:", dataToInsert);
      return NextResponse.json(ApiResponse.error("error.internal_server_error"), {
        status: 500,
      });
    }

    if (data) {
      logger.info("Data inserted successfully:", data);
    }

    return NextResponse.json(
      ApiResponse.success({
        message: "Successfully joined waitlist",
        data: data,
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Waitlist submission error:", error);
    return NextResponse.json(ApiResponse.error("error.internal_server_error"), {
      status: 500,
    });
  }
}

export async function GET() {
  return NextResponse.json(
    ApiResponse.success({ message: "Waitlist API endpoint" }),
    { status: 200 }
  );
}
