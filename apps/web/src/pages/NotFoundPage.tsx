import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="card narrow center">
      <h2>404 - Page not found</h2>
      <Link to="/" className="btn">
        Go to dashboard
      </Link>
    </div>
  );
}
