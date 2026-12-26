interface HeaderProps {
  variant: 'centered' | 'nav';
  backLabel?: string;
  onBack?: () => void;
}

export function Header({ variant, backLabel, onBack }: HeaderProps) {
  if (variant === 'centered') {
    return (
      <header className="w-full border-b border-[#344250] bg-[#1D252D] py-5 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="flex flex-wrap items-baseline justify-center gap-x-2.5 leading-none">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#FF4500]">
              <span className="italic">my</span>PPP
            </span>
            <span className="text-lg sm:text-xl font-medium tracking-tight text-[#CBD5E1]">
              Project Pilot Proposer
            </span>
          </h1>
        </div>
      </header>
    );
  }

  return (
    <header className="no-print w-full border-b border-[#344250] bg-[#1D252D] sticky top-0 z-20">
      <div className="max-w-4xl mx-auto px-4 py-4 grid grid-cols-3 items-center">
        <div className="text-left">
          {backLabel && onBack && (
            <button
              type="button"
              onClick={onBack}
              className="text-xs sm:text-sm font-medium text-[#9BA8B5] hover:text-white transition"
            >
              {backLabel}
            </button>
          )}
        </div>
        <div className="text-center">
          <div className="inline-flex items-baseline gap-1.5 leading-none">
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#FF4500]">
              <span className="italic">my</span>PPP
            </span>
            <span className="hidden sm:inline text-sm font-medium text-[#CBD5E1]">
              Project Pilot Proposer
            </span>
          </div>
        </div>
        <div></div>
      </div>
    </header>
  );
}
