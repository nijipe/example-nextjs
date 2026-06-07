import { NextResponse } from 'next/server';
import { nijipe } from '../../../lib/nijipe';

export async function POST(request: Request) {
  try {
    const invoice = await nijipe.invoices.create({
      amount: 1500,
      currency: "USD",
      description: "Sample Item",
    });

    return NextResponse.redirect(invoice.checkoutUrl, 303);
  } catch (error) {
    return NextResponse.json({ error: 'Error creating invoice' }, { status: 500 });
  }
}
