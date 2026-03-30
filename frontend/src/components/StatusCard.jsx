// Utility helper — kept for backward compat
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function StatusCard({ children }) {
  return children;
}
