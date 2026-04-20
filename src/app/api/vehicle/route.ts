import { NextResponse } from 'next/server';
import { isValidVehicleSelection } from '@/lib/vehicle';

export async function POST(request: Request) {
  const formData = await request.formData();

  const make = String(formData.get('make') ?? '');
  const model = String(formData.get('model') ?? '');
  const badge = String(formData.get('badge') ?? '');
  const logbook = formData.get('logbook');

  if (!make || !model || !badge) {
    return NextResponse.json(
      { message: 'Make, model and badge are required.' },
      { status: 400 }
    );
  }

  if (!isValidVehicleSelection(make, model, badge)) {
    return NextResponse.json(
      { message: 'Selected make, model and badge combination is invalid.' },
      { status: 400 }
    );
  }

  if (!(logbook instanceof File)) {
    return NextResponse.json({ message: 'Logbook file is required.' }, { status: 400 });
  }

  if (logbook.type !== 'text/plain') {
    return NextResponse.json(
      { message: 'Only plain text logbook files are allowed.' },
      { status: 400 }
    );
  }

  const logbookContent = await logbook.text();

  return NextResponse.json({
    make,
    model,
    badge,
    logbookContent
  });
}