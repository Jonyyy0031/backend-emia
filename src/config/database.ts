import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { config } from '../config/environment';

let supabaseClient: SupabaseClient | null = null;

export const getSupabaseClient = (): SupabaseClient => {
    if (!supabaseClient) {
        supabaseClient = createClient(
            config.supabase.url,
            config.supabase.anonKey
        );
    }
    return supabaseClient;
};

export const closeSupabaseClient = () => {
    supabaseClient = null;
};
