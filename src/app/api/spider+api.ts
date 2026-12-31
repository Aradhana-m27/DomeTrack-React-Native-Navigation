export function GET() {
  return Response.json({
    ok: true,
    universe: 'Earth-1610',
    message: 'Expo Router API route active',
  });
}