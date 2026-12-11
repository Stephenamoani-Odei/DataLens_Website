import PageShell from '../components/PageShell.jsx';
import Button from '../components/Button.jsx';
export default function NotFound() {
  return <PageShell><h1 className="mb-3 text-4xl font-bold">Page not found</h1><p className="mb-6 text-slate">The page you're looking for doesn't exist.</p><Button href="/">Back to home</Button></PageShell>;
}
