import { NextRequest } from 'next/server';
import { getSectionData, validSections } from '@/data';
import { apiSuccess, ApiErrors } from '@/lib/api-response';
import type { SectionName } from '@/types/data';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return validSections.map((section) => ({ section }));
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  const { section } = await params;

  if (!validSections.includes(section as SectionName)) {
    return ApiErrors.notFound(`Section '${section}'`);
  }

  const data = getSectionData(section as SectionName);

  if (!data) {
    return ApiErrors.notFound(`Section '${section}'`);
  }

  return apiSuccess(data, section);
}
