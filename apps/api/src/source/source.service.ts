import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SourceService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: { hash: string; path: string; size: number; mimeType?: string; nodeId?: string }) {
    return this.prisma.source.create({ data: data as any });
  }

  findAll() {
    return this.prisma.source.findMany();
  }

  async findOne(id: string) {
    const source = await this.prisma.source.findUnique({ where: { id } });
    if (!source) throw new NotFoundException(`Source ${id} not found`);
    return source;
  }

  remove(id: string) {
    return this.prisma.source.delete({ where: { id } });
  }
}
