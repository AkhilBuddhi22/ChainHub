export default function BrandMark({className = ''}) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-200 ${className}`}>
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          d="m8.8 10.9 6.3-3.1M8.8 13.1l6.3 3.1"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2"
        />
        <circle cx="6.5" cy="12" r="2.5" fill="currentColor" />
        <circle cx="17.5" cy="6.5" r="2.5" fill="currentColor" />
        <circle cx="17.5" cy="17.5" r="2.5" fill="currentColor" />
      </svg>
    </span>
  );
}
