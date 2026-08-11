import { trpc } from './lib/trpc';

async function populateBlog() {
  try {
    console.log('Calling blogPopulate.populate mutation...');
    const result = await trpc.blogPopulate.populate.mutate({});
    console.log('Blog population result:', result);
  } catch (error) {
    console.error('Error populating blog:', error);
  }
}

populateBlog();
