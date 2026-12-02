import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usersApi } from '../api';

export default function UserCreatePage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const user = await usersApi.create({ name: name.trim(), email: email.trim() });
      navigate(`/users/${user.id}`);
    } catch {
      setError('Could not create user (the email may already exist).');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card narrow" onSubmit={onSubmit}>
      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      {error && <p className="error">{error}</p>}
      <div className="actions">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Create user'}
        </button>
        <Link to="/users" className="btn ghost">
          Cancel
        </Link>
      </div>
    </form>
  );
}
