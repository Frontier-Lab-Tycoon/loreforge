import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateNodeDto } from '../node/dto/create-node.dto';

@Injectable()
export class AgentService {
  constructor(private readonly prisma: PrismaService) {}

  async context(nodeId: string) {
    const node = await this.prisma.node.findUnique({
      where: { id: nodeId },
      include: {
        outgoingEdges: { include: { toNode: true } },
        incomingEdges: { include: { fromNode: true } },
      },
    });
    if (!node) throw new NotFoundException(`Node ${nodeId} not found`);
    return node;
  }

  ingest(dto: CreateNodeDto) {
    return this.prisma.node.create({ data: dto });
  }

  async query(q: string) {
    return this.prisma.node.findMany({
      where: {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { content: { contains: q, mode: 'insensitive' } },
        ],
      },
    });
  }
}
