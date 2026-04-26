import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class IngestService {
  async scrape(url: string) {
    const res = await axios.get(url, { timeout: 10000 });
    return { url, html: res.data };
  }

  parse(html: string) {
    const text = html
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return { text, length: text.length };
  }
}
