import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEdgeDto } from './dto/create-edge.dto';
import { UpdateEdgeDto } from './dto/update-edge.dto';

@Injectable()
export class EdgeService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateEdgeDto) {
    return this.prisma.edge.create({ data: dto });
  }

  findAll() {
    return this.prisma.edge.findMany();
  }

  async findOne(id: string) {
    const edge = await this.prisma.edge.findUnique({
      where: { id },
      include: { fromNode: true, toNode: true },
    });
    if (!edge) throw new NotFoundException(`Edge ${id} not found`);
    return edge;
  }

  update(id: string, dto: UpdateEdgeDto) {
    return this.prisma.edge.update({ where: { id }, data: dto });
  }

  remove(id: string) {
    return this.prisma.edge.delete({ where: { id } });
  }
}
