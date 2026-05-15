import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { phone, amount, accountRef } = await req.json();

        const consumerKey = process.env.MPESA_CONSUMER_KEY;
        const consumerSecret = process.env.MPESA_CONSUMER_SECRET;
        const passkey = process.env.MPESA_PASSKEY;
        const shortcode = process.env.MPESA_SHORTCODE;
        const callbackUrl = process.env.MPESA_CALLBACK_URL;

        if (!consumerKey || !consumerSecret) {
            console.warn("Missing M-Pesa credentials. Simulating success for development.");
            return NextResponse.json({ success: true, message: "Simulated STK Push" });
        }

        // 1. Get OAuth token
        const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString("base64");
        const tokenRes = await fetch("https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials", {
            headers: { Authorization: `Basic ${auth}` },
        });

        if (!tokenRes.ok) throw new Error("Failed to get OAuth token");
        const tokenData = await tokenRes.json();
        const token = tokenData.access_token;

        // 2. STK Push
        const timestamp = new Date().toISOString().replace(/[^0-9]/g, "").slice(0, -3);
        const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString("base64");

        const stkRes = await fetch("https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                BusinessShortCode: shortcode,
                Password: password,
                Timestamp: timestamp,
                TransactionType: "CustomerBuyGoodsOnline",
                Amount: amount,
                PartyA: phone,
                PartyB: shortcode,
                PhoneNumber: phone,
                CallBackURL: callbackUrl,
                AccountReference: accountRef,
                TransactionDesc: "Rebuild Morpus Donation"
            })
        });

        const stkData = await stkRes.json();
        return NextResponse.json({ success: true, data: stkData });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
