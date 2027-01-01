import { supabase } from './supabase';

/**
 * Fetch all todo lists owned by the given user.
 * RLS on the server enforces auth.uid() = user_id, so users only ever see
 * their own lists even without the client-side filter.
 */
export async function fetchLists(userId) {
  const { data, error } = await supabase
    .from('todo_lists')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  return { data, error };
}

/**
 * Create a new todo list for the given user.
 */
export async function createList(userId, name) {
  const { data, error } = await supabase
    .from('todo_lists')
    .insert([{ user_id: userId, name }])
    .select()
    .single();
  return { data, error };
}
