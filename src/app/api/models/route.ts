import { NextResponse } from 'next/server';
import { ModelOption } from '@/app/types/chat';
export const dynamic = 'force-dynamic';

const MODEL_NAME = process.env.MODEL_NAME || '';

function loadModelsFromEnv(): ModelOption[] {
  if (!MODEL_NAME) {
    return [];
  }

  return [
    {
      id: MODEL_NAME,
      name: MODEL_NAME,
    },
  ];
}

export async function GET() {
  try {
    const models = loadModelsFromEnv();
    return NextResponse.json({ models });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to load models' }, { status: 500 });
  }
}
