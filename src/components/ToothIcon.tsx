export default function ToothIcon({ className = "", sparkle = false }: { className?: string; sparkle?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path
        d="M20 7c-7 0-12 5-12 13 0 6 2 10 4 14 2 5 2 12 3 17 1 6 3 8 5 8 3 0 4-4 5-9 1-4 2-8 7-8s6 4 7 8c1 5 2 9 5 9 2 0 4-2 5-8 1-5 1-12 3-17 2-4 4-8 4-14 0-8-5-13-12-13-5 0-8 3-12 3S25 7 20 7z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {sparkle && (
        <path d="M52 4l1.6 4.4L58 10l-4.4 1.6L52 16l-1.6-4.4L46 10l4.4-1.6z" fill="currentColor" />
      )}
    </svg>
  );
}
