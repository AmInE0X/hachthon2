import { summarizeText } from '../../utils/ai';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  
  if (!body.text) {
    throw createError({ statusCode: 400, statusMessage: 'Text is required' });
  }

  try {
    const result = await summarizeText(body.text);
    return { data: result };
  } catch (error: any) {
    throw createError({ statusCode: 500, statusMessage: error.statusMessage || error.message });
  }
});
