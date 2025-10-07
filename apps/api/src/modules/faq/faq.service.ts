// apps/api/src/modules/faq/faq.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class FaqService {
  private endpoint = process.env.AZURE_SEARCH_ENDPOINT!;
  private key = process.env.AZURE_SEARCH_KEY!;
  private index = process.env.AZURE_SEARCH_INDEX!;

  async search(query: string, topK = 5) {
    const url = `${this.endpoint}/indexes/${this.index}/docs/search?api-version=2023-11-01`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'api-key': this.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        search: query,
        top: topK,
        queryType: 'semantic', // switch to 'simple' if semantic not configured
        semanticConfiguration: 'default', // remove if not set
      }),
    });
    const data = await res.json();
    return (data.value || []).map((d: any) => ({
      id: d.id, title: d.title, snippet: d.body?.slice(0, 300), url: d.url
    }));
  }
}
