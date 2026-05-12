import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import connectToDatabase from '@/lib/mongodb';
import Setting from '@/models/Setting';

export async function GET() {
  try {
    await connectToDatabase();
    let settings = await Setting.findOne();
    
    if (!settings) {
      settings = await Setting.create({});
    }

    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || (session.user as any).role !== 'admin') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const data = await req.json();
    await connectToDatabase();
    
    const settings = await Setting.findOneAndUpdate({}, data, { new: true, upsert: true });

    return NextResponse.json({ message: 'Settings updated successfully', settings });
  } catch (error) {
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
