import { useState } from 'react';
import { createList } from '../lib/lists';

export default function ListCreateForm({ userId, onListCreated }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter a list name.');
      return;
    }

    setSubmitting(true);
    try {
      const { data, error: err } = await createList(userId, name.trim());
      if (err) {
        setError(err.message || 'Unable to create list. Please try again.');
      } else {
        setName('');
        onListCreated?.(data);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="list-create-form" noValidate>
      {error && <div className="error" role="alert">{error}</div>}
      <div className="field">
        <label htmlFor="list-name">List name</label>
        <input
          id="list-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Groceries"
          disabled={submitting}
        />
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Creating…' : 'Create list'}
      </button>
    </form>
  );
}
