import { NextRequest, NextResponse } from 'next/server';
import { streamText } from 'ai';
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';

export const maxDuration = 60;

const MODEL_API_KEY = process.env.MODEL_API_KEY || '';
const MODEL_BASE_URL = process.env.MODEL_BASE_URL || '';
const MODEL_NAME = process.env.MODEL_NAME || '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid request: messages array is required' },
        { status: 400 }
      );
    }

    if (!MODEL_API_KEY || !MODEL_BASE_URL || !MODEL_NAME) {
      throw new Error(
        'Model configuration is incomplete. Please configure MODEL_API_KEY, MODEL_BASE_URL, and MODEL_NAME.'
      );
    }

    const gateway = createOpenAICompatible({
      name: 'byteplus',
      apiKey: MODEL_API_KEY,
      baseURL: MODEL_BASE_URL,
    });

    const formattedMessages = messages.map((msg: any) => ({
      role: msg.role,
      content: msg.content,
    }));

    const result = streamText({
      model: gateway(MODEL_NAME) as any,
      messages: formattedMessages,
      system: '你是一个乐于助人的助手，能够回答问题并帮助完成任务',
    });

    return result.toTextStreamResponse();
  } catch (error: any) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred while processing your request' },
      { status: 500 }
    );
  }
}
