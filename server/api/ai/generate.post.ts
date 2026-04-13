import { generateText } from '../../utils/ai';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  
  if (!body.prompt) {
    throw createError({ statusCode: 400, statusMessage: 'Prompt is required' });
  }

  try {
    const result = await generateText(body.prompt);
    return { data: result };
  } catch (error: any) {
    throw createError({ statusCode: 500, statusMessage: error.statusMessage || error.message });
  }
});
