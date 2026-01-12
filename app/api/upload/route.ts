import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const files = formData.getAll('files') as File[];

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: 'No files provided' },
        { status: 400 }
      );
    }

    for (const file of files) {
      await prisma.uploadedFile.create({
        data: {
          name: file.name,
          size: file.size,
          source: 'Files', 
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Upload error:', error);

    return NextResponse.json(
      { error: 'Upload failed' },
      { status: 500 }
    );
  }
}
