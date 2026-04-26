import { Controller, Get, Post, Query, Body } from '@nestjs/common';
import { AgentService } from './agent.service';
import { CreateNodeDto } from '../node/dto/create-node.dto';

@Controller('agent')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Get('context')
  context(@Query('nodeId') nodeId: string) {
    return this.agentService.context(nodeId);
  }

  @Post('ingest')
  ingest(@Body() dto: CreateNodeDto) {
    return this.agentService.ingest(dto);
  }

  @Get('query')
  query(@Query('q') q: string) {
    return this.agentService.query(q);
  }
}
