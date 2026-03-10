import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import { join } from 'path';

export async function GET(request: NextRequest) {
  try {
    const filePath = join(process.cwd(), 'public', 'resume', 'RakshitGupta_Resume.pdf');
    const fileBuffer = await readFile(filePath);

    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    console.log(`[Resume Download] IP: ${ip}, Time: ${new Date().toISOString()}`);

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="RakshitGupta_Resume.pdf"',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch (error) {
    console.error('Resume download failed:', error);
    return NextResponse.json(
      { success: false, error: { code: 'NOT_FOUND', message: 'Resume file not found' } },
      { status: 404 }
    );
  }
}
