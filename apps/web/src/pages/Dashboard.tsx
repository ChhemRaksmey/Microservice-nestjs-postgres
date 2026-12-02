import { Link } from 'react-router-dom';
import { useUsers } from '../hooks/useUsers';

export default function Dashboard() {
  const { users, loading, error } = useUsers();

  const sorted = [...users].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  const today = new Date().toDateString();
  const joinedToday = users.filter((u) => new Date(u.createdAt).toDateString() === today).length;

  return (
    <>
      {error && <p className="error">{error}</p>}

      <div className="stats">
        <div className="card stat">
          <span className="muted">Total users</span>
          <strong>{loading ? '...' : users.length}</strong>
        </div>
        <div className="card stat">
          <span className="muted">Joined today</span>
          <strong>{loading ? '...' : joinedToday}</strong>
        </div>
        <div className="card stat">
          <span className="muted">Newest user</span>
          <strong className="small">{sorted[0]?.name ?? '-'}</strong>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <h2>Recent users</h2>
          <Link to="/users">View all</Link>
        </div>
        {sorted.slice(0, 5).map((u) => (
          <Link key={u.id} to={`/users/${u.id}`} className="row">
            <div className="avatar sm">{u.name.charAt(0).toUpperCase()}</div>
            <div>
              <div>{u.name}</div>
              <div className="muted">{u.email}</div>
            </div>
          </Link>
        ))}
        {!loading && users.length === 0 && <p className="muted">No users yet.</p>}
      </div>
    </>
  );
}
