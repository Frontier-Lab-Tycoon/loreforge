import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNodeDto } from './dto/create-node.dto';
import { UpdateNodeDto } from './dto/update-node.dto';

@Injectable()
export class NodeService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateNodeDto) {
    return this.prisma.node.create({ data: dto as any });
  }

  search(q: string) {
    return this.prisma.node.findMany({
      where: {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { content: { contains: q, mode: 'insensitive' } },
        ],
      },
    });
  }

  findAll() {
    return this.prisma.node.findMany();
  }

  async findOne(id: string) {
    const node = await this.prisma.node.findUnique({
      where: { id },
      include: {
        outgoingEdges: { include: { toNode: true } },
        incomingEdges: { include: { fromNode: true } },
      },
    });
    if (!node) throw new NotFoundException(`Node ${id} not found`);
    return node;
  }

  update(id: string, dto: UpdateNodeDto) {
    return this.prisma.node.update({ where: { id }, data: dto as any });
  }

  remove(id: string) {
    return this.prisma.node.delete({ where: { id } });
  }
}
