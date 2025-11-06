import { logger } from "@/app/core";
import { NextRequest, NextResponse } from "next/server";

const CONFIG = {
    BASE_URL: "https://pay.chargily.net/test/api/pay-v2",
    CHARGILY_PUBLIC_KEY: "test_pk_KuKw1YDg3nbTN8nO9eO4Klu6VDbhNPekiUTSNGd0",
    CHARGILY_SECRET_KEY: "test_sk_xkKhnYVuxsualoP9Nn4tsqZx9MfnjZl3pceFnO2C",
};

import { z } from "zod";

export const CheckoutResponseSchema = z.object({
    livemode: z.boolean(),
    id: z.string(),
    entity: z.literal("checkout"),
    amount: z.number(),
    currency: z.string(),
    fees: z.number(),
    fees_on_merchant: z.number(),
    fees_on_customer: z.number(),
    pass_fees_to_customer: z.nullable(z.any()),
    chargily_pay_fees_allocation: z.string(),
    status: z.string(),
    fulfillment_status: z.string(),
    deposit_transaction_id: z.nullable(z.string()),
    locale: z.string(),
    description: z.nullable(z.string()),
    metadata: z.nullable(z.any()),
    success_url: z.string().url(),
    failure_url: z.nullable(z.string().url()),
    webhook_endpoint: z.nullable(z.string()),
    payment_method: z.nullable(z.string()),
    invoice_id: z.nullable(z.string()),
    customer_id: z.nullable(z.string()),
    payment_link_id: z.nullable(z.string()),
    created_at: z.number(),
    updated_at: z.number(),
    shipping_address: z.nullable(z.any()),
    collect_shipping_address: z.number(),
    discount: z.nullable(z.any()),
    amount_without_discount: z.number(),
    earnings_consumed: z.number(),
    paid_checkouts_consumed: z.number(),
    notification_status: z.string(),
    checkout_url: z.string().url(),
});

///////////////

export async function GET(request: NextRequest) {
    try {
        // TODO: retreive transaction
    } catch (error) {
        console.error("Transaction retreival failed:", error);
        return NextResponse.json(
            { success: false, error: "Transaction retreival failed" },
            { status: 500 },
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        // TODO: retreive plan info
        // TODO: validate the user's session existence

        // 1) The creation of a Checkout
        const payload = {
            amount: 2000,
            currency: "dzd",
            success_url: "https://your-cool-website.com/payments/success",
        };

        try {
            const response_raw = await fetch(
                "https://pay.chargily.net/test/api/v2/checkouts",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${CONFIG.CHARGILY_SECRET_KEY}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                },
            );
            const response = await response_raw.json();

            const { error, data } = CheckoutResponseSchema.safeParse(response);
            if (error || !data) {
                throw logger.error(
                    "invalid response structure from checkout creation",
                    error,
                );
            }

            // TODO: save transaction info

            return NextResponse.json(
                {
                    success: true,
                    checkout_url: data.checkout_url,
                },
                { status: 200 },
            );
        } catch {
            return NextResponse.json(
                {
                    success: false,
                    error: "failed to create transaction checkout object.",
                },
                { status: 400 },
            );
        }
    } catch (error) {
        console.error("Transaction submission failed:", error);
        return NextResponse.json(
            { success: false, error: "Transaction submission failed" },
            { status: 500 },
        );
    }
}
