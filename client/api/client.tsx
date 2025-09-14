// import { createClient } from '@supabase/supabase-js';

import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}


export type User = {
  id: string;
  role: string;
  email: string;
  organization_id: string | null;
};

