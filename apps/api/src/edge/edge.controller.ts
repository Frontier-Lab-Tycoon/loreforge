import { Controller, Get, Post, Delete, Body, Param } from '@nestjs/common';
import { EdgeService } from './edge.service';

@Controller('edges')
export class EdgeController {
  constructor(private readonly edgeService: EdgeService) {}

  @Post()
  create(@Body() body: { sourceId: string; targetId: string; type: string; metadata?: string }) {
    return this.edgeService.create(body);
  }

  @Get()
  findAll() {
    return this.edgeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.edgeService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.edgeService.remove(id);
  }
}
