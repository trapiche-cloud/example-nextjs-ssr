let counter = 0

export async function GET() {
  return Response.json({ count: counter })
}

export async function POST(request) {
  const { action } = await request.json()
  if (action === 'increment') counter++
  else if (action === 'decrement') counter--
  return Response.json({ count: counter })
}
