import { ArrowRight } from 'lucide-react';
import A from './A.jsx';
export default function Button({ href, variant = 'primary', children, className = '', ...p }) {
  const iconOnly = variant === 'icon';
  const v = variant === 'primary' ? 'bg-gradient-to-r from-blue to-bright text-white' : iconOnly ? 'text-cloud hover:bg-panel' : 'border border-line text-cloud hover:border-bright';
  const Tag = href ? A : 'button';
  return <Tag href={href} {...p} className={`group inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan ${iconOnly ? 'h-10 w-10 shrink-0' : 'w-full px-5 py-3 sm:w-auto'} ${v} ${className}`}>
    {children}{!iconOnly && <ArrowRight size={16} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />}</Tag>;
}
