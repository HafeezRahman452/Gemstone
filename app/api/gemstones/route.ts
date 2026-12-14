import { NextRequest, NextResponse } from 'next/server';
import { GEMSTONES, getSpeciesGuideBySlug } from '@/lib/gemstones';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') ?? '').trim().toLowerCase();
  const typeParam = searchParams.get('type') ?? '';
  const slugParam = searchParams.get('slug') ?? '';
  const shape = searchParams.get('shape') ?? '';
  const cert = searchParams.get('cert') ?? '';
  const minPrice = Number(searchParams.get('minPrice') ?? '0');
  const maxPrice = Number(searchParams.get('maxPrice') ?? '10000000');
  const minCarat = Number(searchParams.get('minCarat') ?? '0');
  const maxCarat = Number(searchParams.get('maxCarat') ?? '100');
  const sort = searchParams.get('sort') ?? 'featured';

  const resolvedType =
    slugParam && slugParam !== 'all'
      ? getSpeciesGuideBySlug(slugParam).type
      : typeParam;

  let results = GEMSTONES.filter((stone) => {
    if (
      resolvedType &&
      resolvedType !== 'All' &&
      stone.type.toLowerCase() !== resolvedType.toLowerCase()
    ) {
      return false;
    }
    if (shape && shape !== 'All' && stone.shape.toLowerCase() !== shape.toLowerCase()) {
      return false;
    }
    if (cert && cert !== 'All' && stone.cert.toLowerCase() !== cert.toLowerCase()) {
      return false;
    }
    if (stone.priceUsd < minPrice || stone.priceUsd > maxPrice) return false;
    if (stone.carat < minCarat || stone.carat > maxCarat) return false;
    if (q) {
      const hay =
        `${stone.sku} ${stone.title} ${stone.type} ${stone.shape} ${stone.origin} ${stone.cert} ${stone.colorGrade}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sort === 'price-asc') {
    results = [...results].sort((a, b) => a.priceUsd - b.priceUsd);
  } else if (sort === 'price-desc') {
    results = [...results].sort((a, b) => b.priceUsd - a.priceUsd);
  } else if (sort === 'carat-desc') {
    results = [...results].sort((a, b) => b.carat - a.carat);
  }

  return NextResponse.json({
    total: results.length,
    gemstones: results,
  });
}
