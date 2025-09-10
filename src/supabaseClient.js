import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mfevmjmzvdwglghfojnt.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1mZXZtam16dmR3Z2xnaGZvam50Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4ODcyMzUsImV4cCI6MjA3MjQ2MzIzNX0.2Bsao-FxEF5EaHtgK5vwou9247Q2BYqK1vu-zMxj6Zo"
export const supabase = createClient(supabaseUrl, supabaseKey)