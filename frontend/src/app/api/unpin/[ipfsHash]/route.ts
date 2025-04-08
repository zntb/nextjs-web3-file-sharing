import { NextResponse } from 'next/server';
import axios from 'axios';

interface UnpinTypes {
  params: Promise<{ ipfsHash: string }>;
}

export async function DELETE(req: Request, { params }: UnpinTypes) {
  const { ipfsHash } = await params;

  try {
    const res = await axios.delete(
      `https://api.pinata.cloud/pinning/unpin/${ipfsHash}`,
      {
        headers: {
          pinata_api_key: process.env.NEXT_PUBLIC_PINATA_API_KEY!,
          pinata_secret_api_key: process.env.NEXT_PUBLIC_PINATA_SECRET_KEY!,
        },
      },
    );

    return NextResponse.json({
      success: true,
      message: 'Unpinned successfully',
    });
  } catch (error: any) {
    console.error('Pinata unpin error:', error.response?.data || error.message);
    return NextResponse.json(
      { success: false, message: 'Failed to unpin file' },
      { status: 500 },
    );
  }
}
