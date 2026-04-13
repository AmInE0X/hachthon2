import { getServerSupabase } from '../../utils/supabase';

export default defineEventHandler(async (event) => {
  const supabase = getServerSupabase();

  // READ ALL: Fetch all records from the 'items' table
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message,
    });
  }

  return { items: data };
});
