import { Command, CommandRunner } from 'nest-commander';
import { Logger } from '@nestjs/common';
import { TestService } from 'src/agents/test';
import { anthropic } from '@ai-sdk/anthropic';
import { streamText } from 'ai';

@Command({ name: 'test' })
export class TestFetchCommand extends CommandRunner {
  private readonly logger = new Logger(TestFetchCommand.name);

  constructor(private testService: TestService) {
    super();
  }

  async run() {
    const { textStream } = streamText({
      model: anthropic('claude-3-5-sonnet-latest'),
      prompt: 'Write a poem about embedding models.',
    });

    for await (const textPart of textStream) {
      console.log(textPart);
    }
  }
}
