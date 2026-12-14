import { NextRequest, NextResponse } from 'next/server';
import { GEMSTONES } from '@/lib/gemstones';
import {
  calculateBespokeQuote,
  METAL_OPTIONS,
  SETTING_STYLES,
  SIDE_STONE_OPTIONS,
  type MetalTypeId,
  type SettingStyleId,
  type SideStoneId,
} from '@/lib/bespoke-pricing';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const sku = String(body?.centerStoneSku ?? '').trim();
    const stone = GEMSTONES.find((g) => g.sku === sku);
    if (!stone) {
      return NextResponse.json(
        { error: 'Requested certified gemstone SKU was not found in vault inventory.' },
        { status: 404 }
      );
    }

    const settingStyle = String(body?.settingStyle ?? 'Solitaire') as SettingStyleId;
    const metalType = String(body?.metalType ?? '18K Yellow Gold') as MetalTypeId;
    const sideStones = String(body?.sideStones ?? 'None') as SideStoneId;
    const ringSize = String(body?.ringSize ?? '6.0').slice(0, 16);
    const engraving = String(body?.engraving ?? '').trim().slice(0, 24);

    if (!SETTING_STYLES.some((s) => s.id === settingStyle)) {
      return NextResponse.json({ error: 'Invalid bespoke setting style.' }, { status: 400 });
    }
    if (!METAL_OPTIONS.some((m) => m.id === metalType)) {
      return NextResponse.json({ error: 'Invalid precious metal selection.' }, { status: 400 });
    }
    if (!SIDE_STONE_OPTIONS.some((s) => s.id === sideStones)) {
      return NextResponse.json({ error: 'Invalid side stone selection.' }, { status: 400 });
    }

    const quote = calculateBespokeQuote({
      stonePriceUsd: stone.priceUsd,
      settingStyle,
      metalType,
      sideStones,
    });

    return NextResponse.json({
      stone: {
        sku: stone.sku,
        title: stone.title,
        carat: stone.carat,
        cert: stone.cert,
        origin: stone.origin,
      },
      configuration: {
        settingStyle,
        metalType,
        sideStones,
        ringSize,
        engraving,
      },
      quote,
    });
  } catch {
    return NextResponse.json({ error: 'Unable to calculate bespoke ring quote.' }, { status: 400 });
  }
}
