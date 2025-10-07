import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class LlmService {
  private client: OpenAI;
  private isAzure: boolean;

  constructor() {
    this.isAzure = !!process.env.AZURE_OPENAI_ENDPOINT;
    this.client = new OpenAI({
      apiKey: this.isAzure ? process.env.AZURE_OPENAI_API_KEY : process.env.OPENAI_API_KEY,
      baseURL: this.isAzure ? `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.AZURE_OPENAI_DEPLOYMENT}` : undefined,
      defaultQuery: this.isAzure ? { 'api-version': process.env.AZURE_OPENAI_API_VERSION || '2024-08-01-preview' } as any : undefined,
      defaultHeaders: this.isAzure ? { 'api-key': process.env.AZURE_OPENAI_API_KEY! } : undefined,
    } as any);
  }

  async chat(system: string, user: string, tools?: any[]) {
    const model = this.isAzure ? undefined : (process.env.OPENAI_MODEL || 'gpt-4o-mini');
    const res = await this.client.chat.completions.create({
      model,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user }
      ],
      tools,
      tool_choice: tools?.length ? 'auto' : undefined,
    } as any);
    return res;
  }
}
