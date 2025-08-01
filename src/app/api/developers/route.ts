import { NextRequest, NextResponse } from 'next/server';
import { getDevelopers, addDeveloper, updateDeveloper, deleteDeveloper } from '@/lib/developers';

export async function GET() {
  try {
    const developers = getDevelopers();
    return NextResponse.json(developers);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch developers' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newDeveloper = addDeveloper(body);
    return NextResponse.json(newDeveloper, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to add developer' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'Developer ID is required' },
        { status: 400 }
      );
    }
    
    const body = await request.json();
    const updatedDeveloper = updateDeveloper(id, body);
    
    if (!updatedDeveloper) {
      return NextResponse.json(
        { error: 'Developer not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(updatedDeveloper);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update developer' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'Developer ID is required' },
        { status: 400 }
      );
    }
    
    const success = deleteDeveloper(id);
    
    if (!success) {
      return NextResponse.json(
        { error: 'Developer not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ message: 'Developer deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete developer' },
      { status: 500 }
    );
  }
}
