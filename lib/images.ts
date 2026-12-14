export const IMAGES = {
  emeraldHero: '/images/emerald_hero.jpg',
  emeraldCushion: '/images/emerald_cushion.jpg',
  emeraldAsscherStep: '/images/emerald_asscher_step.jpg',
  rubyOval: '/images/ruby_oval.jpg',
  rubyCushionUnheated: '/images/ruby_cushion_unheated.jpg',
  sapphireRoyal: '/images/sapphire_royal.jpg',
  sapphireEmeraldCut: '/images/sapphire_emerald_cut.jpg',
  sapphireHaloRing: '/images/sapphire_halo_ring.jpg',
  alexandriteOval: '/images/alexandrite_oval.jpg',
  spinelMahengePink: '/images/spinel_mahenge_pink.jpg',
  tsavoriteGarnetTrillion: '/images/tsavorite_garnet_trillion.jpg',
  morganiteCushion: '/images/morganite_cushion.jpg',
  emeraldDiamondPendant: '/images/emerald_diamond_pendant.jpg',
  sapphireDropEarrings: '/images/sapphire_drop_earrings.jpg',
  paraibaPear: '/images/paraiba_pear.jpg',
  padparadschaOval: '/images/padparadscha_oval.jpg',
  tanzaniteRadiant: '/images/tanzanite_radiant.jpg',
  aquamarineEmerald: '/images/aquamarine_emerald.jpg',
  diamondOvalSolitaire: '/images/diamond_oval_solitaire.jpg',
  diamondEmeraldCutRing: '/images/diamond_emerald_cut_ring.jpg',
  hessoniteGarnetOval: '/images/hessonite_garnet_oval.jpg',
  bespokeEmeraldRing: '/images/bespoke_emerald_ring.jpg',
  bespokeEmeraldLady: '/images/bespoke_emerald_lady.jpg',
  atelierStudio: '/images/atelier_studio.jpg',
} as const;

export type ImageKey = keyof typeof IMAGES;

export function resolveImage(keyOrPath?: string): string {
  if (!keyOrPath) return IMAGES.emeraldCushion;
  if (keyOrPath in IMAGES) {
    return IMAGES[keyOrPath as ImageKey];
  }
  if (keyOrPath.startsWith('/images/')) {
    return keyOrPath;
  }
  return IMAGES.emeraldCushion;
}
