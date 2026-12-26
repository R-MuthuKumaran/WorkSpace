import { CURRENCIES, CurrencyCode } from '../types/proposal';
import { formatRateBadge } from '../utils/pricing';
import { Header } from './Header';

interface Screen1BriefProps {
  briefText: string;
  hourlyRate: number;
  currency: CurrencyCode;
  isAnalyzing: boolean;
  onBriefChange: (value: string) => void;
  onRateChange: (value: number) => void;
  onCurrencyChange: (value: CurrencyCode) => void;
  onLoadSample: (sampleId: 'maison-doree' | 'pulseloop') => void;
  onAnalyze: () => void;
}

export function Screen1Brief({
  briefText,
  hourlyRate,
  currency,
  isAnalyzing,
  onBriefChange,
  onRateChange,
  onCurrencyChange,
  onLoadSample,
  onAnalyze,
}: Screen1BriefProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#1D252D] text-white antialiased">
      <Header variant="centered" />

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 pb-16">
        <p className="mt-8 mb-6 text-center text-xl sm:text-2xl font-semibold tracking-tight text-white">
          From Brief to Proposal in just 3 steps
        </p>

        <section className="bg-[#25303B] border border-[#344250] rounded-2xl p-5 sm:p-7 shadow-xl space-y-6">
          {/* Project Type */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#9BA8B5] mb-2.5">
              Project Type
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="px-3.5 py-2 rounded-lg text-sm font-semibold bg-[#FF4500] text-white shadow-sm"
              >
                Landing Page
              </button>
              <button
                type="button"
                disabled
                className="px-3.5 py-2 rounded-lg text-sm font-medium bg-[#1D252D] border border-[#344250] text-[#64748B] cursor-not-allowed"
              >
                Web App <span className="text-[11px] opacity-75">· Soon</span>
              </button>
              <button
                type="button"
                disabled
                className="px-3.5 py-2 rounded-lg text-sm font-medium bg-[#1D252D] border border-[#344250] text-[#64748B] cursor-not-allowed"
              >
                E-Commerce <span className="text-[11px] opacity-75">· Soon</span>
              </button>
              <button
                type="button"
                disabled
                className="px-3.5 py-2 rounded-lg text-sm font-medium bg-[#1D252D] border border-[#344250] text-[#64748B] cursor-not-allowed"
              >
                Personal Branding <span className="text-[11px] opacity-75">· Soon</span>
              </button>
            </div>
          </div>

          {/* Client Brief */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label
                htmlFor="briefInput"
                className="text-xs font-semibold uppercase tracking-wider text-[#9BA8B5]"
              >
                Client Brief
              </label>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#9BA8B5]">Try sample:</span>
                <button
                  type="button"
                  onClick={() => onLoadSample('maison-doree')}
                  className="font-medium text-[#CBD5E1] underline underline-offset-2 hover:text-[#FF4500] transition"
                >
                  Maison Dorée
                </button>
                <span className="text-[#344250]">·</span>
                <button
                  type="button"
                  onClick={() => onLoadSample('pulseloop')}
                  className="font-medium text-[#CBD5E1] underline underline-offset-2 hover:text-[#FF4500] transition"
                >
                  PulseLoop
                </button>
              </div>
            </div>
            <textarea
              id="briefInput"
              rows={7}
              value={briefText}
              onChange={(e) => onBriefChange(e.target.value)}
              placeholder="Paste the client's email, discovery call notes, or project brief here..."
              className="w-full rounded-xl bg-[#1D252D] border border-[#344250] p-4 text-base sm:text-sm leading-relaxed text-white placeholder-[#64748B] transition resize-y"
            />
          </div>

          {/* Hourly Rate & Currency */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="hourlyRate"
                className="block text-xs font-semibold uppercase tracking-wider text-[#9BA8B5] mb-2"
              >
                Your Hourly Rate
              </label>
              <input
                id="hourlyRate"
                type="number"
                min={1}
                value={hourlyRate || ''}
                onChange={(e) => onRateChange(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl bg-[#1D252D] border border-[#344250] px-4 py-2.5 text-base sm:text-sm font-semibold text-white transition"
              />
            </div>
            <div>
              <label
                htmlFor="currencySelect"
                className="block text-xs font-semibold uppercase tracking-wider text-[#9BA8B5] mb-2"
              >
                Currency
              </label>
              <select
                id="currencySelect"
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                className="w-full rounded-xl bg-[#1D252D] border border-[#344250] px-4 py-2.5 text-base sm:text-sm font-semibold text-white transition"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Live Rate Preview */}
          <div className="flex items-center justify-between text-xs text-[#9BA8B5] bg-[#1D252D]/60 border border-[#344250] rounded-lg px-3.5 py-2.5">
            <span>Applied across upto Proposal:</span>
            <span className="font-semibold text-white">
              {formatRateBadge(hourlyRate, currency)}
            </span>
          </div>

          {/* Submit CTA */}
          <button
            type="button"
            disabled={isAnalyzing}
            onClick={onAnalyze}
            className="w-full py-3.5 px-6 rounded-xl bg-[#FF4500] hover:bg-[#FF5E22] disabled:opacity-70 disabled:cursor-wait text-white font-semibold text-sm sm:text-base transition flex items-center justify-center gap-2 shadow-lg shadow-[#FF4500]/20"
          >
            <span>{isAnalyzing ? 'Analyzing brief with AI…' : 'Analyze Brief →'}</span>
          </button>
        </section>
      </main>
    </div>
  );
}
