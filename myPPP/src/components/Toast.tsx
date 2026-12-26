interface ToastProps {
  message: string | null;
  position?: 'bottom' | 'top';
}

export function Toast({ message, position = 'top' }: ToastProps) {
  const posClasses =
    position === 'bottom'
      ? 'bottom-6 left-1/2 -translate-x-1/2'
      : 'top-20 left-1/2 -translate-x-1/2';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`no-print fixed ${posClasses} bg-[#25303B] border border-[#34D399]/60 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-2xl transition duration-300 z-40 pointer-events-none ${
        message ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {message ?? ''}
    </div>
  );
}
