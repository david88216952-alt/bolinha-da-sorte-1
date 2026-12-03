import { NextResponse } from "next/server";
import { getPixConfig } from "@/lib/settings";
import { OFFICIAL_PIX_KEY_DISPLAY } from "@/lib/pix-emv";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const config = await getPixConfig();
    const rawKey = (config.receiverKey || "").trim();
    const displayKey = rawKey.startsWith("+55")
      ? rawKey.slice(3)
      : rawKey || OFFICIAL_PIX_KEY_DISPLAY;

    return NextResponse.json({
      receiverType: config.receiverType,
      receiverKey: rawKey,
      receiverKeyDisplay: displayKey,
      merchantName: config.merchantName,
      merchantCity: config.merchantCity,
    });
  } catch (error) {
    console.error("Get public pix config error:", error);
    return NextResponse.json(
      {
        receiverType: "KEY",
        receiverKey: "+5575991638134",
        receiverKeyDisplay: OFFICIAL_PIX_KEY_DISPLAY,
        merchantName: "BOLINHA DA SORTE OFICIAL",
        merchantCity: "SAO PAULO",
      },
      { status: 200 }
    );
  }
}
