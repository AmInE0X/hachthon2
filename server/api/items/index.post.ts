import { getServerSupabase } from '../../utils/supabase';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const supabase = getServerSupabase();

  // CREATE: Insert a new record into the 'items' table
  const { data, error } = await supabase
    .from('items')
    .insert([
      {
        title: body.title,
        description: body.description,
        user_id: body.user_id // Optionally bind to a user
      }
    ])
    .select()
    .single();

  if (error) {
    throw createError({
      statusCode: 400,
      statusMessage: error.message,
    });
  }

  return { item: data };
});
