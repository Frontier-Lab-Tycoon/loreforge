import { Controller, Get, Post, Query, Body } from '@nestjs/common';
import { AgentService } from './agent.service';

@Controller('agent')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Get('context')
  context(@Query('nodeId') nodeId: string) {
    return this.agentService.context(nodeId);
  }

  @Post('ingest')
  ingest(@Body() body: any) {
    return this.agentService.ingest(body);
  }

  @Get('query')
  query(@Query('q') q: string) {
    return this.agentService.query(q);
  }
}
