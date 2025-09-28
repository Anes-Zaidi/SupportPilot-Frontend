import logger from "@/app/core/logger";
import { PrivateSupabaseClient } from "@/app/lib/api/privateSupabaseClient";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createErrorResponse, createSuccessResponse } from "@/app/lib/api/response";
import { emailService } from "@/services/emailService";
import { withRateLimit, rateLimiters } from "@/lib/rateLimiter";
import { botDetector } from "@/lib/botDetector";

// Zod schema for demo request validation
const DemoRequestSchema = z.object({
  email: z.string().email("Invalid email format"),
  name: z
    .string()
    .min(1, "Name is required")
    .min(2, "Name must be at least 2 characters"),
  company: z
    .string()
    .min(1, "Company name is required")
    .min(2, "Company name must be at least 2 characters"),
  businessType: z.string().optional(),
  expectedConversations: z.string().optional(),
  preferredTime: z.string().optional(),
  message: z.string().optional(),
});

type DemoRequestSubmission = z.infer<typeof DemoRequestSchema>;

interface DemoRequestEmailData {
  name: string;
  email: string;
  company: string;
  businessType?: string;
  expectedConversations?: string;
  preferredTime?: string;
  message?: string;
}

async function handleDemoRequestPost(request: NextRequest) {
  try {
    // Detect bot
    const botResult = botDetector.detect(request);
    
    // Log bot detection
    if (botResult.isBot) {
      logger.info(`Bot detected on demo request: ${botResult.botType} (${botResult.confidence}) - ${botResult.ip}`);
      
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
    const validationResult = DemoRequestSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(createErrorResponse("error.validation_failed"), {
        status: 400,
      });
    }

    // Check if email already exists
    const { data: existingData } = await PrivateSupabaseClient.from("demo_requests")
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
      business_type: validatedData.businessType || null,
      expected_conversations: validatedData.expectedConversations || null,
      prefered_time: validatedData.preferredTime || null,
      additional_info: validatedData.message || null,
    };

    logger.info("Demo request data to insert:", dataToInsert);

    const { data, error } = await PrivateSupabaseClient.from("demo_requests").insert(
      dataToInsert
    );

    if (error) {
      logger.error("Error inserting demo request data:", error);
      logger.debug("Error with this data:", dataToInsert);
      return NextResponse.json(createErrorResponse("error.internal_server_error"), {
        status: 500,
      });
    }

    if (data) {
      logger.info("Demo request data inserted successfully:", data);
    }

    // Send confirmation email to the user
    try {
      const emailResult = await emailService.sendDemoRequestConfirmation({
        name: validatedData.name,
        email: validatedData.email,
        company: validatedData.company,
        businessType: validatedData.businessType,
        expectedConversations: validatedData.expectedConversations,
        preferredTime: validatedData.preferredTime,
        message: validatedData.message,
      });

      if (emailResult.success) {
        logger.info("Demo request confirmation email sent successfully to:", validatedData.email);
      } else {
        logger.error("Failed to send demo request confirmation email:", emailResult.error);
        // Don't fail the entire request if email fails, just log it
      }
    } catch (emailError) {
      logger.error("Error sending demo request confirmation email:", emailError);
      // Don't fail the entire request if email fails, just log it
    }

    // Send notification email to support team
    try {
      const supportEmailResult = await emailService.sendDemoRequestNotification({
        name: validatedData.name,
        email: validatedData.email,
        company: validatedData.company,
        businessType: validatedData.businessType,
        expectedConversations: validatedData.expectedConversations,
        preferredTime: validatedData.preferredTime,
        message: validatedData.message,
      });

      if (supportEmailResult.success) {
        logger.info("Demo request notification email sent to support team");
      } else {
        logger.error("Failed to send demo request notification email:", supportEmailResult.error);
        // Don't fail the entire request if email fails, just log it
      }
    } catch (emailError) {
      logger.error("Error sending demo request notification email:", emailError);
      // Don't fail the entire request if email fails, just log it
    }

    return NextResponse.json(
      createSuccessResponse({
        message: "Demo request submitted successfully",
        data: data,
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Demo request submission error:", error);
    return NextResponse.json(createErrorResponse("error.internal_server_error"), {
      status: 500,
    });
  }
}

// Export with rate limiting
export const POST = withRateLimit(handleDemoRequestPost, rateLimiters.waitlist);

export async function GET() {
  return NextResponse.json(
    createSuccessResponse({ message: "Demo request API endpoint" }),
    { status: 200 }
  );
}
