import type { APIRoute } from 'astro';
import runs from '../../data/runs.json';

export const prerender = true;

export const GET: APIRoute = () => {
  return new Response(
    JSON.stringify({ count: runs.length, runs }, null, 2),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } }
  );
};
