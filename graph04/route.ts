import { NextResponse } from 'next/server';
import { executeQuery } from '@/app/lib/db';

export async function GET() {
  try {
    const products = await executeQuery<{}>(
      `SELECT 
        yr,
        ROUND(AVG(opening)) AS avg_opening,
        MAX(opening) AS max_opening,
        MIN(opening) AS min_opening,
        (SELECT ROUND(AVG(opening)) FROM topopening) AS overall_avg
      FROM (
        SELECT year(release_date) AS yr, opening FROM topopening
      ) AS t
      GROUP BY yr
      ORDER BY yr;`
    );
    return NextResponse.json(products);
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ message: 'Error fetching products' }, { status: 500 });
  }
}