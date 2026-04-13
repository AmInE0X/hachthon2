import { getServerSupabase } from '../../utils/supabase';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id');
  const supabase = getServerSupabase();

  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'ID is required' });
  }

  // DELETE: Remove a specific record
  const { error } = await supabase
    .from('items')
    .delete()
    .eq('id', id);

  if (error) {
    throw createError({ statusCode: 400, statusMessage: error.message });
  }

  return { success: true, message: 'Item deleted successfully' };
});
