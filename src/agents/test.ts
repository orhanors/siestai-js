import { Injectable } from '@nestjs/common';
import { generateText } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';

@Injectable()
export class TestService {
  async testAgent(): Promise<string> {
    const { text } = await generateText({
      model: anthropic('claude-3-5-sonnet-latest'),
      prompt: 'What is langgraph used for?',
    });
    return text;
  }
}
