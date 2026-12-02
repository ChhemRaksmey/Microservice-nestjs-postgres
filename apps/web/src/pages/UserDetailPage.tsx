import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { User, usersApi } from '../api';

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    usersApi
      .get(id!)
      .then((u) => {
        setUser(u);
        setError('');
      })
      .catch(() => setError('User not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="card narrow">
      <Link to="/users">&larr; Back to users</Link>
      {loading && <p className="muted">Loading...</p>}
      {error && <p className="error">{error}</p>}
      {user && (
        <div className="detail">
          <div className="avatar lg">{user.name.charAt(0).toUpperCase()}</div>
          <h2>{user.name}</h2>
          <dl>
            <dt>ID</dt>
            <dd>{user.id}</dd>
            <dt>Email</dt>
            <dd>{user.email}</dd>
            <dt>Created</dt>
            <dd>{new Date(user.createdAt).toLocaleString()}</dd>
          </dl>
        </div>
      )}
    </div>
  );
}
