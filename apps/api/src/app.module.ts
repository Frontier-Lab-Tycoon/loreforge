import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { NodeModule } from './node/node.module';
import { EdgeModule } from './edge/edge.module';
import { SourceModule } from './source/source.module';

@Module({
  imports: [PrismaModule, NodeModule, EdgeModule, SourceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
