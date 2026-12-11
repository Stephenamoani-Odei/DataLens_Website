import { Link } from '@tanstack/react-router';
// Smart anchor: "#id" scrolls to a landing-page section from any route, "/path" is an in-app page, anything else is a normal link.
export default function A({ href = '', children, ...p }) {
  if (href.length > 1 && href.startsWith('#')) return <Link to="/" hash={href.slice(1)} {...p}>{children}</Link>;
  if (href.startsWith('/')) { const [path, hash] = href.split('#'); return <Link to={path || '/'} hash={hash} {...p}>{children}</Link>; }
  return <a href={href} {...p}>{children}</a>;
}
