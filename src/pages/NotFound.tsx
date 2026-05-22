import { Link } from 'react-router-dom';
import { Button } from '@/components/primitives';

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
    <p className="text-sm font-semibold uppercase tracking-widest text-secondary">404</p>
    <h1 className="mt-4 font-display text-4xl text-foreground">Page not found</h1>
    <p className="mt-3 max-w-sm text-muted-foreground">The page you’re looking for doesn’t exist.</p>
    <Link to="/" className="mt-8">
      <Button>Back home</Button>
    </Link>
  </div>
);

export default NotFound;
