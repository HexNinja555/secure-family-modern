import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://gwngfeybjauybtfkefus.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjI0ODI3Y2IwLTBlZGItNDRmZS04Y2NjLTEyM2M1YTkzM2RmYSJ9.eyJwcm9qZWN0SWQiOiJnd25nZmV5YmphdXlidGZrZWZ1cyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzgxMDE2NDQ4LCJleHAiOjIwOTYzNzY0NDgsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.soPdG5G4voLQdOBmX8GTe0CzrVX1UtXc82I_GK3k9AE';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };