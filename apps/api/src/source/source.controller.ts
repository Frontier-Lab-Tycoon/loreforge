import { Controller, Get, Post, Delete, Body, Param } from '@nestjs/common';
import { SourceService } from './source.service';

@Controller('sources')
export class SourceController {
  constructor(private readonly sourceService: SourceService) {}

  @Post()
  create(@Body() body: { hash: string; path: string; size: number; mimeType?: string; nodeId?: string }) {
    return this.sourceService.create(body);
  }

  @Get()
  findAll() {
    return this.sourceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sourceService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sourceService.remove(id);
  }
}
