import { NextRequest, NextResponse } from 'next/server';

interface ErrorData {
  message: string;
  stack?: string;
  componentStack?: string;
  timestamp: string;
  userAgent: string;
  url: string;
  context?: string;
}

export async function POST(request: NextRequest) {
  try {
    const errorData: ErrorData = await request.json();
    
    // Validate required fields
    if (!errorData.message || !errorData.timestamp) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // TODO(stagewise): Replace with actual error monitoring service
    // Examples: Sentry, LogRocket, Bugsnag, etc.
    
    // For now, log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Client Error:', {
        message: errorData.message,
        stack: errorData.stack,
        url: errorData.url,
        timestamp: errorData.timestamp,
        userAgent: errorData.userAgent
      });
    }

    // In production, you would send to your error monitoring service:
    /*
    if (process.env.NODE_ENV === 'production') {
      // Example with Sentry
      Sentry.captureException(new Error(errorData.message), {
        tags: {
          component: 'client-side',
          url: errorData.url
        },
        extra: {
          stack: errorData.stack,
          componentStack: errorData.componentStack,
          userAgent: errorData.userAgent
        }
      });

      // Or example with custom logging service
      await fetch(process.env.ERROR_LOGGING_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.ERROR_LOGGING_TOKEN}`
        },
        body: JSON.stringify({
          level: 'error',
          message: errorData.message,
          metadata: {
            stack: errorData.stack,
            url: errorData.url,
            userAgent: errorData.userAgent,
            timestamp: errorData.timestamp
          }
        })
      });
    }
    */

    // Store in database for analysis (optional)
    /*
    await db.errorLogs.create({
      data: {
        message: errorData.message,
        stack: errorData.stack,
        url: errorData.url,
        userAgent: errorData.userAgent,
        timestamp: new Date(errorData.timestamp),
        resolved: false
      }
    });
    */

    return NextResponse.json({ 
      success: true, 
      message: 'Error logged successfully' 
    });

  } catch (error) {
    console.error('Error logging API failed:', error);
    
    return NextResponse.json(
      { error: 'Failed to log error' },
      { status: 500 }
    );
  }
}

// Optional: GET endpoint to retrieve error statistics (for admin dashboard)
export async function GET(request: NextRequest) {
  // TODO(stagewise): Implement error statistics endpoint for admin dashboard
  // This could return error counts, most common errors, etc.
  
  const { searchParams } = new URL(request.url);
  const timeframe = searchParams.get('timeframe') || '24h';
  
  // Mock response - replace with actual data
  const mockStats = {
    totalErrors: 12,
    resolvedErrors: 8,
    criticalErrors: 2,
    timeframe,
    commonErrors: [
      {
        message: 'Network request failed',
        count: 5,
        lastOccurred: new Date().toISOString()
      },
      {
        message: 'Component render error',
        count: 3,
        lastOccurred: new Date().toISOString()
      }
    ]
  };

  return NextResponse.json(mockStats);
}