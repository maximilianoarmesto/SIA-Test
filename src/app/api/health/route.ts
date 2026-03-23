import { NextResponse } from 'next/server'
import { db } from '@/db'
import { users } from '@/db/schema'

export async function GET() {
  try {
    // Test database connection
    await db.select().from(users).limit(1)
    
    return NextResponse.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      database: 'connected',
      service: 'Test SIA Demo'
    })
  } catch (error) {
    console.error('Health check failed:', error)
    
    return NextResponse.json(
      {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        database: 'disconnected',
        service: 'Test SIA Demo',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 503 }
    )
  }
}