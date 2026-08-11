import { useEffect } from 'react';
import { trpc } from './lib/trpc';

export default function PopulateBlogClient() {
  const populateMutation = trpc.blogPopulate.populate.useMutation();

  useEffect(() => {
    if (populateMutation.status === 'idle') {
      populateMutation.mutate({});
    }
  }, [populateMutation]);

  if (populateMutation.status === 'loading') {
    return <div>Populating blog...</div>;
  }

  if (populateMutation.status === 'success') {
    return <div>Blog populated successfully!</div>;
  }

  if (populateMutation.status === 'error') {
    return <div>Error populating blog: {populateMutation.error.message}</div>;
  }

  return null;
}
