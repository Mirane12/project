import { useEffect } from 'react';
import NotFound from '../components/NotFound';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = '404 - Page introuvable | Margagui';
  }, []);

  return <NotFound />;
}
