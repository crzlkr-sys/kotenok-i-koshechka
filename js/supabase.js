// Подключение нашей маленькой почты к Supabase

const SUPABASE_URL = "https://ofxmxwxyywomzngfkwff.supabase.co";

const SUPABASE_KEY = "sb_publishable_RSWSa050K3WKEljnv-JUvA_u8hNQY_B";

// Создание клиента Supabase

window.mailSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);
