import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { forwardToAppsScript } from '@/lib/appsScript';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, phone, subject, service, message } = data;

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    let newMessage;
    try {
      newMessage = await prisma.contactMessage.create({
        data: {
          name,
          email,
          phone: phone || null,
          subject: subject || null,
          service: service || null,
          message,
          isRead: false,
        }
      });
    } catch (dbError: any) {
      console.error('Contact DB error:', dbError?.message || dbError);
      // Still try to forward to Apps Script even if DB fails
    }

    // Forward to Google Apps Script — non-blocking, never crash the route
    try {
      await forwardToAppsScript('contact', {
        name,
        email,
        phone: phone || '',
        subject: subject || '',
        service: service || '',
        message
      });
    } catch (scriptError: any) {
      console.error('Apps Script forwarding error:', scriptError?.message || scriptError);
    }

    return NextResponse.json({ success: true, message: newMessage || null });
  } catch (error: any) {
    console.error('Contact submit error:', error?.message || error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
