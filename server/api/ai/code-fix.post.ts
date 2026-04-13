import { fixCode } from '../../utils/ai';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  
  if (!body.code) {
    throw createError({ statusCode: 400, statusMessage: 'Code is required' });
  }

  try {
    const result = await fixCode(body.code);
    return { data: result };
  } catch (error: any) {
    throw createError({ statusCode: 500, statusMessage: error.statusMessage || error.message });
  }
});
