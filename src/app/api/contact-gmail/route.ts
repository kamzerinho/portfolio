// src/app/api/contact-gmail/route.ts
import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const { email, phone, message, model, setup, name } = await req.json();

    // Validate required environment variables
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.error('Missing Gmail environment variables');
      return NextResponse.json(
        { error: 'Email service not configured' }, 
        { status: 500 }
      );
    }

    // Validate required fields (only email and message are required)
    if (!email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' }, 
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Verify transporter configuration
    await transporter.verify();

    const subject = model && setup
      ? `New window request: ${model} - ${setup}`
      : 'New contact message';

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject,
      text: `Name: ${name || 'Not specified'}\nE-Mail: ${email}\nTelefon: ${phone || 'Not specified'}\nMessage: ${message || 'No message'}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Email sending error:', err);
    
    if (err instanceof Error) {
      return NextResponse.json(
        { error: err.message }, 
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: 'Unknown error occurred' }, 
      { status: 500 }
    );
  }
}