export function estimateTokens(text:string){
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.round(words * 0.75);
}
