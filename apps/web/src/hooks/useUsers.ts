import { useCallback, useEffect, useState } from 'react';
import { User, usersApi } from '../api';

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    try {
      setLoading(true);
      setUsers(await usersApi.list());
      setError('');
    } catch (e) {
      setError((e as Error).message + ' - is the api-gateway running on :3000?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { users, loading, error, reload };
}
