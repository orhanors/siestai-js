import { Module } from '@nestjs/common';
import { TestModule } from 'src/agents/test.module';
import { TestFetchCommand } from './test.command';

@Module({
  imports: [TestModule],
  providers: [TestFetchCommand],
})
export class CommandModule {}
