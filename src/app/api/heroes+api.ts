import { HEROES_DATA } from '../../data/heroes-data';

export function GET() {
  return Response.json({
    ok: true,
    universe: 'Spider-Verse',
    count: HEROES_DATA.length,
    heroes: HEROES_DATA.map((h) => ({
      id: h.id,
      codename: h.codename,
      name: h.name,
      universe: h.universe,
      signatureMove: h.signatureMove,
    })),
  });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    heroId?: string;
    note?: string;
  };

  if (!body.heroId) {
    return Response.json(
      { ok: false, error: 'heroId is required' },
      { status: 400 }
    );
  }

  return Response.json(
    {
      ok: true,
      saved: {
        heroId: body.heroId,
        note: body.note ?? 'Patrol ping logged',
      },
    },
    { status: 201 }
  );
}