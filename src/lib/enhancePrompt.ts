export async function enhancePrompt(raw: string){
  return [
    'You are a helpful expert. Respond concisely.',
    'Include numbered steps when helpful.',
    'Cite tradeoffs if recommending.',
    '',
    'User question:',
    raw.trim()
  ].join('\n');
}
