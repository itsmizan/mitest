import type { APIRoute } from 'astro';
import requests from '../../data/requests.json';

export const prerender = true;

export const GET: APIRoute = () => {
  return new Response(
    JSON.stringify({ count: requests.length, requests }, null, 2),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } }
  );
};
