import logger from "@/app/core/logger";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createErrorResponse , createSuccessResponse } from "@/app/lib/api/response";
import { emailService } from "@/services/emailService";
import { withRateLimit, rateLimiters } from "@/lib/rateLimiter";
import { botDetector } from "@/lib/botDetector";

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

async function handleWaitlistPost(request: NextRequest) {
  try {
    // Detect bot
    const botResult = botDetector.detect(request);
    
    // Log bot detection
    if (botResult.isBot) {
      logger.info(`Bot detected on waitlist: ${botResult.botType} (${botResult.confidence}) - ${botResult.ip}`);
      
      // Allow search engines and LLM providers, block only scraping bots
      if (botDetector.isScrapingBot(botResult) && !botDetector.isLLMProvider(botResult)) {
        return NextResponse.json(
          createErrorResponse("error.access_denied"),
          { status: 403 }
        );
      }
    }

    const body = await request.json();

    // Validate with Zod
    const validationResult = WaitlistSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(createErrorResponse("error.validation_failed"), {
        status: 400,
      });
    }

    // Check if email already exists
    const { data: existingData } = await PrivateSupabaseClient.from("waitlist")
      .select("*")
      .eq("email", validationResult.data.email);
    if (existingData && existingData.length > 0) {
      return NextResponse.json(createErrorResponse("error.email_already_exists"), {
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
      return NextResponse.json(createErrorResponse("error.internal_server_error"), {
        status: 500,
      });
    }

    if (data) {
      logger.info("Data inserted successfully:", data);
    }

    // Send welcome email to the user
    try {
      const emailResult = await emailService.sendWaitlistWelcome({
        name: validatedData.name,
        email: validatedData.email,
        businessType: validatedData.businessType,
        expectedConversations: validatedData.expectedConversations,
      });

      if (emailResult.success) {
        logger.info("Welcome email sent successfully to:", validatedData.email);
      } else {
        logger.error("Failed to send welcome email:", emailResult.error);
        // Don't fail the entire request if email fails, just log it
      }
    } catch (emailError) {
      logger.error("Error sending welcome email:", emailError);
      // Don't fail the entire request if email fails, just log it
    }

    return NextResponse.json(
      createSuccessResponse({
        message: "Successfully joined waitlist",
        data: data,
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Waitlist submission error:", error);
    return NextResponse.json(createErrorResponse("error.internal_server_error"), {
      status: 500,
    });
  }
}

// Export with rate limiting
export const POST = withRateLimit(handleWaitlistPost, rateLimiters.waitlist);

export async function GET() {
  return NextResponse.json(
    createSuccessResponse({ message: "Waitlist API endpoint" }),
    { status: 200 }
  );
}
