import type { APIRoute } from 'astro';
import templates from '../../data/templates.json';

export const prerender = true;

export const GET: APIRoute = () => {
  return new Response(
    JSON.stringify({ count: templates.length, templates }, null, 2),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } }
  );
};
