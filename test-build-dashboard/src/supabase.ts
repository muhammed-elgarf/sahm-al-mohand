import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jfgxmfqbuirkrnzffkdc.supabase.co';

const supabasePublishableKey = 'sb_publishable_9q8KlNCJ5GiUpNOC9TrYbg_ZNTP29xg';

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);
