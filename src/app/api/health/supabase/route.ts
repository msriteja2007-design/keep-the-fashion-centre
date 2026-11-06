import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/client';

export async function GET() {
  const isConfigured = isSupabaseConfigured();

  if (!isConfigured) {
    return NextResponse.json({
      status: 'pending_configuration',
      message: 'Supabase URL or Anon Key is still using default placeholders in .env.local.',
      checks: {
        configured: false,
        authConnected: false,
        tablesFound: false,
      },
    }, { status: 200 });
  }

  try {
    const supabase = createClient();

    // 1. Check Auth service connectivity
    const { error: authError } = await supabase.auth.getSession();
    if (authError) {
      return NextResponse.json({
        status: 'auth_error',
        message: `Connected to Supabase but Auth returned an error: ${authError.message}`,
        checks: {
          configured: true,
          authConnected: false,
          tablesFound: false,
        },
      }, { status: 400 });
    }

    // 2. Check Database connectivity and tables existence
    const { error: tableError } = await supabase
      .from('profiles')
      .select('count', { count: 'exact', head: true });

    if (tableError) {
      // If table doesn't exist, schema.sql has not been run in SQL Editor
      if (tableError.code === '42P01') {
        return NextResponse.json({
          status: 'schema_missing',
          message: 'Connected to Supabase successfully! However, the database tables do not exist yet. Please run supabase/schema.sql in the Supabase SQL Editor.',
          checks: {
            configured: true,
            authConnected: true,
            tablesFound: false,
          },
          errorDetail: tableError.message,
        }, { status: 200 });
      }

      return NextResponse.json({
        status: 'table_query_error',
        message: `Database query issue: ${tableError.message}`,
        checks: {
          configured: true,
          authConnected: true,
          tablesFound: false,
        },
        errorDetail: tableError,
      }, { status: 400 });
    }

    return NextResponse.json({
      status: 'success',
      message: 'Supabase is fully connected and ready! Auth and database tables are verified.',
      checks: {
        configured: true,
        authConnected: true,
        tablesFound: true,
      },
    }, { status: 200 });

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown connection error';
    return NextResponse.json({
      status: 'connection_failed',
      message: `Failed to connect to Supabase: ${message}`,
      checks: {
        configured: true,
        authConnected: false,
        tablesFound: false,
      },
    }, { status: 500 });
  }
}
