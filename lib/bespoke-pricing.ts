export const SETTING_STYLES = [
  {
    id: 'Solitaire',
    name: 'Signature Claw Solitaire',
    subtitle: 'Hand-forged cathedral gallery with needle-point eagle prongs',
    basePriceUsd: 1650,
    craftingWeeks: 3,
  },
  {
    id: 'French-Cut Halo',
    name: 'French-Cut Diamond Halo',
    subtitle: 'Precision micro-pavé diamond frame (0.42 ct F-VS1)',
    basePriceUsd: 2950,
    craftingWeeks: 4,
  },
  {
    id: 'Three-Stone',
    name: 'Architectural Three-Stone',
    subtitle: 'Balanced trilogy mount with sculpted gallery bridge',
    basePriceUsd: 2450,
    craftingWeeks: 4,
  },
  {
    id: 'Cathedral Vintage',
    name: 'Cathedral Heritage Filigree',
    subtitle: 'Hand-pierced milgrain basket inspired by 1920s Paris',
    basePriceUsd: 2650,
    craftingWeeks: 5,
  },
  {
    id: 'Bezel Modern',
    name: 'Flush Satin Bezel',
    subtitle: 'Low-profile protective collet for active heirloom wear',
    basePriceUsd: 1950,
    craftingWeeks: 3,
  },
] as const;

export const METAL_OPTIONS = [
  { id: 'Platinum 950', label: 'Platinum 950', surchargeUsd: 450, swatch: '#D8DDE0' },
  { id: '18K Yellow Gold', label: '18K Yellow Gold', surchargeUsd: 0, swatch: '#DFBD76' },
  { id: '18K Rose Gold', label: '18K Rose Gold', surchargeUsd: 0, swatch: '#DFB19B' },
  { id: '18K White Gold', label: '18K White Gold', surchargeUsd: 120, swatch: '#E9ECEF' },
] as const;

export const SIDE_STONE_OPTIONS = [
  { id: 'None', label: 'Pure Metal Gallery', caratWeight: 0, surchargeUsd: 0 },
  { id: 'Tapered Baguette Diamonds', label: 'Tapered Baguette Diamonds', caratWeight: 0.45, surchargeUsd: 1850 },
  { id: 'French-Cut Pavé', label: 'French-Cut Diamond Pavé', caratWeight: 0.36, surchargeUsd: 1350 },
  { id: 'Trillion Natural Diamonds', label: 'Matched Trillion Diamonds', caratWeight: 0.62, surchargeUsd: 2400 },
] as const;

export type SettingStyleId = (typeof SETTING_STYLES)[number]['id'];
export type MetalTypeId = (typeof METAL_OPTIONS)[number]['id'];
export type SideStoneId = (typeof SIDE_STONE_OPTIONS)[number]['id'];

export const RING_SIZES = [
  '4.0', '4.5', '5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0', '9.5', '10.0',
] as const;

export interface CustomQuoteBreakdown {
  stonePriceUsd: number;
  baseSettingUsd: number;
  metalSurchargeUsd: number;
  sideStonesUsd: number;
  settingPriceUsd: number;
  totalPriceUsd: number;
  craftingWeeks: number;
  cadRenderHours: number;
  lineSummary: string;
}

export function calculateBespokeQuote(params: {
  stonePriceUsd: number;
  settingStyle: SettingStyleId;
  metalType: MetalTypeId;
  sideStones: SideStoneId;
}): CustomQuoteBreakdown {
  const styleObj =
    SETTING_STYLES.find((s) => s.id === params.settingStyle) ?? SETTING_STYLES[0];
  const metalObj =
    METAL_OPTIONS.find((m) => m.id === params.metalType) ?? METAL_OPTIONS[1];
  const sideObj =
    SIDE_STONE_OPTIONS.find((s) => s.id === params.sideStones) ?? SIDE_STONE_OPTIONS[0];

  const settingPriceUsd =
    styleObj.basePriceUsd + metalObj.surchargeUsd + sideObj.surchargeUsd;
  const totalPriceUsd = params.stonePriceUsd + settingPriceUsd;

  return {
    stonePriceUsd: params.stonePriceUsd,
    baseSettingUsd: styleObj.basePriceUsd,
    metalSurchargeUsd: metalObj.surchargeUsd,
    sideStonesUsd: sideObj.surchargeUsd,
    settingPriceUsd,
    totalPriceUsd,
    craftingWeeks: styleObj.craftingWeeks + (sideObj.id !== 'None' ? 1 : 0),
    cadRenderHours: 48,
    lineSummary: `${styleObj.name} in ${metalObj.label}${sideObj.id !== 'None' ? ` with ${sideObj.label}` : ''}`,
  };
}
