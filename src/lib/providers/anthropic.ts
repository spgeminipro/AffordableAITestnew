import Anthropic from '@anthropic-ai/sdk';
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function chat(prompt: string){
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error('Missing ANTHROPIC_API_KEY');
  }
  const r = await anthropic.messages.create({
    model: 'claude-3-5-sonnet-20240620',
    max_tokens: 800,
    messages: [{ role: 'user', content: prompt }]
  });
  const text = (r.content as any[])?.map((c:any)=> ('text' in c ? c.text : '')).join('\n') || '';
  return { text };
}
