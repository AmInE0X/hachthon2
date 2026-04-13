import { getServerSupabase } from '../../utils/supabase';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id');
  const body = await readBody(event);
  const supabase = getServerSupabase();

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID is required' });
  }

  // UPDATE: Update a specific record
  const { data, error } = await supabase
    .from('items')
    .update({
      title: body.title,
      description: body.description,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw createError({ statusCode: 400, statusMessage: error.message });
  }

  return { item: data };
});
