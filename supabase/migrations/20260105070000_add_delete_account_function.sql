-- Create a function to handle account deletion
-- This function will be called from the application to delete a user's account
CREATE OR REPLACE FUNCTION delete_user_account()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  current_user_id UUID;
BEGIN
  -- Get the current authenticated user ID
  current_user_id := auth.uid();

  IF current_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  -- Delete user data from all tables (cascade should handle this, but being explicit)
  DELETE FROM public.user_profiles WHERE id = current_user_id;
  DELETE FROM public.chat_sessions WHERE user_id = current_user_id;
  DELETE FROM public.chat_messages WHERE session_id IN (SELECT id FROM public.chat_sessions WHERE user_id = current_user_id);
  DELETE FROM public.mood_entries WHERE user_id = current_user_id;
  DELETE FROM public.journal_entries WHERE user_id = current_user_id;

  -- Note: We cannot delete from auth.users in this function
  -- Instead, we'll mark the user for deletion and handle it via a separate process
  -- For now, we'll just delete the user data and let Supabase's auth.users handle the rest
END;
$$;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION delete_user_account() TO authenticated;
