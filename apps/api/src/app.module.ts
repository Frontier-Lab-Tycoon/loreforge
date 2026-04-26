import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { NodeModule } from './node/node.module';
import { EdgeModule } from './edge/edge.module';
import { SourceModule } from './source/source.module';
import { IngestModule } from './ingest/ingest.module';
import { AgentModule } from './agent/agent.module';

@Module({
  imports: [PrismaModule, NodeModule, EdgeModule, SourceModule, IngestModule, AgentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
