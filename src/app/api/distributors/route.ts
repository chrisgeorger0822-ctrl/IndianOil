import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');

  // Realistic mock data sorted by proximity (simulated)
  const distributors = [
    { id: 1, name: 'Mumbai Indane Gas', distance_km: 1.2, stock_status: 'Available', phone: '022-22841111' },
    { id: 2, name: 'West End HP Service', distance_km: 2.4, stock_status: 'Low', phone: '022-22852222' },
    { id: 3, name: 'Shivaji Bharat Gas', distance_km: 3.8, stock_status: 'Available', phone: '022-22863333' },
  ];

  return NextResponse.json({ distributors });
}
