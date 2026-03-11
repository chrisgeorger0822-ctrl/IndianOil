import { NextResponse } from 'next/server';

const MOCK_DB = {
  mumbai: { city: 'Mumbai', state: 'Maharashtra', price_14kg: 950.50, updated_at: new Date().toISOString() },
  delhi: { city: 'Delhi', state: 'Delhi', price_14kg: 903.00, updated_at: new Date().toISOString() },
  bangalore: { city: 'Bangalore', state: 'Karnataka', price_14kg: 975.00, updated_at: new Date().toISOString() },
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get('city')?.toLowerCase();

  if (city && city in MOCK_DB) {
    return NextResponse.json(MOCK_DB[city as keyof typeof MOCK_DB], {
      headers: { 'Cache-Control': 'public, max-age=3600' }
    });
  }

  return NextResponse.json(MOCK_DB, {
    headers: { 'Cache-Control': 'public, max-age=3600' }
  });
}
