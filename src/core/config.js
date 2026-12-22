// CCE StableOS v4 — central runtime configuration.
// Keep only publishable browser-safe values here. Never place service_role secrets in this file.
// ══════════════════════════════════════════════════════════
// SUPABASE CONFIG
// ══════════════════════════════════════════════════════════
const SB_URL='https://cce-preview.invalid';
const SB_KEY='preview-only';
// ══════════════════════════════════════════════════════════
// APP CONFIG — عدّل رقم الواتساب قبل النشر الرسمي
// ══════════════════════════════════════════════════════════
const CLUB_WHATSAPP='X'; // مثال: 97339000000
const CLUB_IBAN='PREVIEW — DO NOT PAY';
window.CCE_RLS_SQL="See supabase/migrations/20260710_unified_member_portal.sql";



window.CCE_CONFIG=Object.freeze({SUPABASE_URL:SB_URL,SUPABASE_PUBLISHABLE_KEY:SB_KEY,WHATSAPP:CLUB_WHATSAPP,IBAN:CLUB_IBAN});
