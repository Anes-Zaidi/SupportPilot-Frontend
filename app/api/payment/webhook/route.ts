import { z } from "zod";
import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/app/core";
import { createHmac } from "node:crypto";

const CONFIG = {
    BASE_URL: "https://pay.chargily.net/test/api/pay-v2",
    CHARGILY_PUBLIC_KEY: "test_pk_KuKw1YDg3nbTN8nO9eO4Klu6VDbhNPekiUTSNGd0",
    CHARGILY_SECRET_KEY: "test_sk_xkKhnYVuxsualoP9Nn4tsqZx9MfnjZl3pceFnO2C",
};

export const WebhookSchema = z.object({
    id: z.string(),
    entity: z.literal("event"),
    livemode: z.union([z.literal("true"), z.literal("false")]),
    type: z.enum(["checkout.paid", "checkout.failed"]),
    data: z.object({
        id: z.string(),
        entity: z.literal("checkout"),
        fees: z.number().nullable(),
        amount: z.number(),
        locale: z.string().nullable(),
        status: z.enum(["paid", "failed"]).optional(),
        metadata: z.record(z.any()).nullable(),
        created_at: z.number(),
        invoice_id: z.string().nullable(),
        updated_at: z.number(),
        customer_id: z.string().nullable(),
        description: z.string().nullable(),
        failure_url: z.string().url().nullable(),
        success_url: z.string().url().nullable(),
        payment_method: z.string().nullable(),
        payment_link_id: z.string().nullable(),
        pass_fees_to_customer: z.boolean().nullable(),
        chargily_pay_fees_allocation: z.string().nullable(),
        shipping_address: z.any().nullable(),
        collect_shipping_address: z.union([z.number(), z.boolean()]).nullable(),
        discount: z.number().nullable(),
        amount_without_discount: z.number().nullable(),
        url: z.string().url(),
    }),
    created_at: z.number(),
    updated_at: z.number(),
});

export async function POST(request: NextRequest) {
    try {
        // check for valid signatures
        const signature = request.headers.get("signature");
        let encrypted_payload = JSON.stringify(request.body);
        const computed_signature = createHmac(
            "sha256",
            CONFIG.CHARGILY_SECRET_KEY,
        )
            .update(encrypted_payload)
            .digest("hex");
        if (computed_signature !== signature) {
            return NextResponse.json(
                { success: false, error: "invalid request signature" },
                { status: 403 },
            );
        }

        // validate payload's content
        const { error, data: payload } =
            WebhookSchema.safeParse(encrypted_payload);
        if (error || !payload) {
            logger.error(
                "/api/payment/webhook: zod payload validation failed.",
                error,
            );
            return NextResponse.json(
                { success: false, error: "invalid request body." },
                { status: 400 },
            );
        }

        switch (payload.type) {
            case "checkout.paid":
                console.log(payload);
                // TODO: update user plan! correspondily and save other data
                break;
            case "checkout.failed":
                // if the user failed to perform the transaction
                logger.error(
                    "/api/payment/webhook: got checkout.failed.",
                    payload,
                );
                // TODO: tell the user why didn't his transaction proceed!
                return NextResponse.json(
                    {
                        success: false,
                        error: "Transaction processing failed.",
                    },
                    { status: 400 },
                );
        }

        return NextResponse.json(
            { success: true, error: "Transaction prcoessed successfully." },
            { status: 200 },
        );
    } catch (error) {
        console.error("Transaction submission failed:", error);
        return NextResponse.json(
            { success: false, error: "Transaction processing failed." },
            { status: 500 },
        );
    }
}
