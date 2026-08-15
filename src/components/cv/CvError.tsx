interface CvErrorProps {
  error: Error | null;
  onRetry: () => void;
}

export function CvError({ error, onRetry }: CvErrorProps) {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mb-4">
        <svg
          className="w-6 h-6 text-red-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h2 className="text-lg font-semibold text-gray-900">
        Failed to load CV
      </h2>
      <p className="mt-2 text-gray-600">
        {error?.message || 'Something went wrong. Please try again.'}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Retry
      </button>
    </div>
  );
}
