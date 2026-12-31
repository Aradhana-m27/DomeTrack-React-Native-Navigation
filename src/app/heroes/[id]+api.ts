import { HEROES_DATA } from '../../../data/heroes-data';

type RouteContext = {
  id?: string;
  params?: { id?: string };
};

export function GET(request: Request, context: RouteContext) {
  const urlId = new URL(request.url).pathname.split('/').pop();
  const rawId = context?.id ?? context?.params?.id ?? urlId ?? '';
  const id = decodeURIComponent(rawId).trim();

  if (!id) {
    return Response.json(
      { ok: false, error: 'Hero id is required' },
      { status: 400 }
    );
  }

  const hero = HEROES_DATA.find(
    (item) => item.id.toLowerCase() === id.toLowerCase()
  );

  if (!hero) {
    return Response.json(
      { ok: false, error: `Hero "${id}" not found` },
      { status: 404 }
    );
  }

  return Response.json({ ok: true, hero });
}