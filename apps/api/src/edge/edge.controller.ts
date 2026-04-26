import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { EdgeService } from './edge.service';
import { CreateEdgeDto } from './dto/create-edge.dto';
import { UpdateEdgeDto } from './dto/update-edge.dto';

@Controller('edges')
export class EdgeController {
  constructor(private readonly edgeService: EdgeService) {}

  @Post()
  create(@Body() dto: CreateEdgeDto) {
    return this.edgeService.create(dto);
  }

  @Get()
  findAll() {
    return this.edgeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.edgeService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEdgeDto) {
    return this.edgeService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.edgeService.remove(id);
  }
}
