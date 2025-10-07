import { Body, Controller, Post } from '@nestjs/common';
import { LlmService } from './llm.service';
import { ToolsService } from './tools.service';

@Controller('v1/agent')
export class AgentController {
  constructor(private llm: LlmService, private tools: ToolsService) {}

  @Post('chat')
  async chat(@Body() body: { role: 'STUDENT'|'INSTRUCTOR'|'ADMIN'; message: string }) {
    const system = `You are a role-aware driving school assistant. Role: ${body.role}. Ask for missing info succinctly. Confirm before scheduling or cancelling.`;
    const tools = [
      { type: 'function', function: { name: 'schedule_lesson', parameters: { type: 'object', properties: { studentId: { type: 'number' }, instructorId: { type: 'number' }, startAt: { type: 'string' }, endAt: { type: 'string' } }, required: ['studentId','instructorId','startAt','endAt'] } } },
      { type: 'function', function: { name: 'cancel_lesson',   parameters: { type: 'object', properties: { appointmentId: { type: 'number' } }, required: ['appointmentId'] } } },
      { type: 'function', function: {
      name: 'search_faq',
      parameters: { type:'object', properties:{ query:{type:'string'}, topK:{type:'number'} }, required:['query'] }
  }},
    ];

    const res = await this.llm.chat(system, body.message, tools);
    const choice = res.choices[0];
    const call = choice.message.tool_calls?.[0];

    if (call) {
      const { name } = call.function as any;
      const args = JSON.parse((call.function as any).arguments || '{}');
      const output = await (this.tools as any)[name](args);
      return { tool: name, args, output };
    }
    return { reply: choice.message.content };
  }
}
