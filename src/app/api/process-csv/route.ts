import { NextRequest, NextResponse } from 'next/server';
import { CSVProcessor } from '@/services/csvProcessor';
import { MaxFileSize } from '@lib/consts';
import { getErrorMessage } from '@lib/errors';

export async function POST(request: NextRequest) {
  let csvContent = '';

  try {
    const file = await getFile(request);
    csvContent = (await file.text()).trim();
    if (!csvContent || csvContent.length < 10) {
      throw new Error('CSV file is empty');
    }
  } catch (validationError) {
    return NextResponse.json(
      { error: getErrorMessage(validationError) },
      { status: 400 }
    );
  }

  try {
    const result = await CSVProcessor.processCSV(csvContent);
    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('CSV processing error:', error);

    return NextResponse.json(
      { error: getErrorMessage(error) },
      { status: 500 }
    );
  }
}

// Handle other HTTP methods
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST to upload CSV files.' },
    { status: 405 }
  );
}

async function getFile(request: NextRequest): Promise<File> {
  const formData = await request.formData();
  const file = formData.get('file') as File;

  if (!file) {
    throw new Error("'No file provided'");
  }

  if (file.size > MaxFileSize) {
    throw new Error('File size must be less than 10MB');
  }

  const allowedMimeTypes = ['text/csv', 'application/csv', 'text/plain'];
  if (!allowedMimeTypes.includes(file.type)) {
    throw new Error(`File must be a CSV file (but got ${file.type})`);
  }

  return file;
}
