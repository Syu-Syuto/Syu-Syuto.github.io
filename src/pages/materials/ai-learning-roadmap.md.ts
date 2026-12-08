import { buildMarkdown } from '../../lib/ai-learning-roadmap';
export function GET() {
  return new Response(buildMarkdown(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
