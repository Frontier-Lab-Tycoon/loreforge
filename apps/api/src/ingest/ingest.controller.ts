import { Controller, Post, Body } from '@nestjs/common';
import { IngestService } from './ingest.service';

@Controller('ingest')
export class IngestController {
  constructor(private readonly ingestService: IngestService) {}

  @Post('scrape')
  async scrape(@Body('url') url: string) {
    return this.ingestService.scrape(url);
  }

  @Post('parse')
  async parse(@Body('html') html: string) {
    return this.ingestService.parse(html);
  }
}
