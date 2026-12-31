import { HEROES_DATA } from '../../data/heroes-data';

export function GET(
  _request: Request,
  context: { id?: string }
) {
  const id = context?.id;
  const hero = HEROES_DATA.find((item) => item.id === id);

  if (!hero) {
    return Response.json(
      { ok: false, error: `Hero "${id ?? ''}" not found` },
      { status: 404 }
    );
  }

  return Response.json({ ok: true, hero });
}