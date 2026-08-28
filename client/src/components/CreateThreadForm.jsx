import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createThread } from '../services/threads.service.js';

export function CreateThreadForm() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createThread,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['threads'] });
      setTitle('');
      setBody('');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({ title, body });
  };

  return (
    <form onSubmit={handleSubmit} className="create-thread-form">
      <h3>Create a New Thread</h3>

      {mutation.isError && (
        <div className="error-message">
          {mutation.error?.response?.data?.message ||
            mutation.error?.message ||
            'Failed to create thread.'}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter thread title..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="body">Body</label>
        <textarea
          id="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your thread contents..."
        />
      </div>

      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Posting…' : 'Post Thread'}
      </button>
    </form>
  );
}

export default CreateThreadForm;