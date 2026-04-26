import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class EdgeService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: { sourceId: string; targetId: string; type: string; metadata?: string }) {
    return this.prisma.edge.create({
      data: {
        fromId: data.sourceId,
        toId: data.targetId,
        type: data.type as any,
        metadata: data.metadata ? JSON.parse(data.metadata) : undefined,
      } as Prisma.EdgeUncheckedCreateInput,
    });
  }

  findAll() {
    return this.prisma.edge.findMany({ include: { fromNode: true, toNode: true } });
  }

  async findOne(id: string) {
    const edge = await this.prisma.edge.findUnique({
      where: { id },
      include: { fromNode: true, toNode: true },
    });
    if (!edge) throw new NotFoundException(`Edge ${id} not found`);
    return edge;
  }

  remove(id: string) {
    return this.prisma.edge.delete({ where: { id } });
  }
}
