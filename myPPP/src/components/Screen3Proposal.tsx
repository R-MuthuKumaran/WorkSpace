import { AppState } from '../types/proposal';
import {
  formatAmountWithCode,
  formatRateBadge,
  formatSymbolAmount,
} from '../utils/pricing';
import { buildPdfFilename, buildProposalSummaryText } from '../utils/proposalExport';
import { Header } from './Header';

interface Screen3ProposalProps {
  state: AppState;
  onBack: () => void;
  onPreparedByChange: (value: string) => void;
  onPreparedForChange: (value: string) => void;
  onToast: (message: string) => void;
}

export function Screen3Proposal({
  state,
  onBack,
  onPreparedByChange,
  onPreparedForChange,
  onToast,
}: Screen3ProposalProps) {
  const includedReqs = state.requirements.filter((r) => r.included);
  const includedAddons = state.recommendations.filter((v) => v.included_as_addon);
  const assumptions = state.ambiguities.filter((a) => a.resolution === 'add_assumption');
  const outOfScope = state.ambiguities.filter((a) => a.resolution === 'out_of_scope');
  const openQuestions = state.ambiguities.filter((a) => a.resolution === 'ask_client');

  const coreHours = includedReqs.reduce((s, r) => s + r.estimated_hours, 0);
  const addonHours = includedAddons.reduce((s, v) => s + v.estimated_hours, 0);
  const coreTotal = coreHours * state.hourlyRate;
  const addonTotal = addonHours * state.hourlyRate;

  const estimatedWeeks = Math.max(1, Math.ceil(coreHours / 18));
  const todayLabel = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  // Dynamic section numbering (01, 02, 03...)
  let sectionCounter = 0;
  const nextSectionNum = () => {
    sectionCounter += 1;
    return String(sectionCounter).padStart(2, '0');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildProposalSummaryText(state));
      onToast('Proposal summary copied to clipboard!');
    } catch {
      onToast('Could not access clipboard in this browser.');
    }
  };

  const handleSavePdf = () => {
    const prevTitle = document.title;
    const pdfTitle = buildPdfFilename(state.preparedFor || state.clientName);
    document.title = pdfTitle;

    const restoreTitle = () => {
      document.title = prevTitle;
      window.removeEventListener('afterprint', restoreTitle);
    };
    window.addEventListener('afterprint', restoreTitle);

    try {
      window.print();
      onToast(`Print dialog opened (suggested file: ${pdfTitle}.pdf).`);
    } catch {
      restoreTitle();
      onToast('Could not open print dialog in this browser.');
    }
  };

  return (
    <div className="min-h-screen bg-[#1D252D] text-slate-900 antialiased pb-28">
      <Header variant="nav" backLabel="← Edit Analysis Review" onBack={onBack} />

      <main className="px-4 sm:px-6 pt-8 pb-6">
        <article className="paper-sheet max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="h-1.5 w-full bg-[#FF4500]"></div>

          <div className="p-7 sm:p-11">
            {/* Header Metadata */}
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF4500]">
                Project Proposal
              </span>
              <span className="text-xs font-medium text-slate-500">{todayLabel}</span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {state.projectTitle}
            </h1>

            <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Prepared By
                </div>
                <input
                  type="text"
                  value={state.preparedBy}
                  onChange={(e) => onPreparedByChange(e.target.value)}
                  className="editable-field mt-1 font-semibold text-slate-800 bg-transparent w-full text-base sm:text-sm"
                />
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Prepared For
                </div>
                <input
                  type="text"
                  value={state.preparedFor}
                  onChange={(e) => onPreparedForChange(e.target.value)}
                  className="editable-field mt-1 font-semibold text-slate-800 bg-transparent w-full text-base sm:text-sm"
                />
              </div>
            </div>

            {/* 3-Card Summary Strip */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Core Investment
                </div>
                <div className="mt-1 text-xl font-extrabold text-slate-900">
                  {formatAmountWithCode(coreTotal, state.currency)}
                </div>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Total Hours
                </div>
                <div className="mt-1 text-xl font-extrabold text-slate-900">
                  {coreHours} hr
                </div>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Optional Add-Ons
                </div>
                <div className="mt-1 text-xl font-extrabold text-emerald-700">
                  +{formatAmountWithCode(addonTotal, state.currency)}
                </div>
              </div>
            </div>

            {/* Dynamic Editorial Sections */}
            <div className="mt-9">
              {state.overviewSummary && (
                <section className="proposal-section">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    <span className="text-[#FF4500] mr-2">{nextSectionNum()}</span>
                    Project Overview
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {state.overviewSummary}
                  </p>
                </section>
              )}

              {includedReqs.length > 0 && (
                <section className="proposal-section">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    <span className="text-[#FF4500] mr-2">{nextSectionNum()}</span>
                    Core Deliverables &amp; Estimate
                  </h2>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                          <th className="py-2 pr-4">Deliverable</th>
                          <th className="py-2 px-3 text-right">Hrs</th>
                          <th className="py-2 pl-3 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        {includedReqs.map((req) => (
                          <tr key={req.id}>
                            <td className="py-2.5 pr-4">{req.title}</td>
                            <td className="py-2.5 px-3 text-right whitespace-nowrap">
                              {req.estimated_hours}h
                            </td>
                            <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                              {formatSymbolAmount(
                                req.estimated_hours * state.hourlyRate,
                                state.currency
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="bg-[#F8FAFC] border-t border-slate-200 font-bold text-slate-900">
                          <td className="py-3 pl-3 pr-4">
                            Core Subtotal ({formatRateBadge(state.hourlyRate, state.currency)})
                          </td>
                          <td className="py-3 px-3 text-right">{coreHours}h</td>
                          <td className="py-3 pr-3 pl-3 text-right">
                            {formatSymbolAmount(coreTotal, state.currency)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </section>
              )}

              {includedAddons.length > 0 && (
                <section className="proposal-section">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    <span className="text-[#FF4500] mr-2">{nextSectionNum()}</span>
                    Optional Value-Add Upgrades
                  </h2>
                  <ul className="mt-3 space-y-3 text-sm text-slate-700">
                    {includedAddons.map((addon) => (
                      <li key={addon.id} className="flex justify-between gap-4">
                        <div>
                          <div className="font-semibold text-slate-900">{addon.title}</div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {addon.client_value}
                          </div>
                        </div>
                        <span className="whitespace-nowrap font-semibold text-emerald-700">
                          {addon.estimated_hours}h · +
                          {formatSymbolAmount(
                            addon.estimated_hours * state.hourlyRate,
                            state.currency
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {assumptions.length > 0 && (
                <section className="proposal-section">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    <span className="text-[#FF4500] mr-2">{nextSectionNum()}</span>
                    Agreed Assumptions
                  </h2>
                  <ul className="mt-2.5 list-disc list-inside space-y-1.5 text-sm text-slate-600">
                    {assumptions.map((a) => (
                      <li key={a.id}>{a.suggested_assumption}</li>
                    ))}
                  </ul>
                </section>
              )}

              {outOfScope.length > 0 && (
                <section className="proposal-section">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    <span className="text-[#FF4500] mr-2">{nextSectionNum()}</span>
                    Out of Scope (Not Included)
                  </h2>
                  <ul className="mt-2.5 list-disc list-inside space-y-1.5 text-sm text-slate-600">
                    {outOfScope.map((a) => (
                      <li key={a.id}>{a.gap_title}</li>
                    ))}
                  </ul>
                </section>
              )}

              {openQuestions.length > 0 && (
                <section className="proposal-section">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    <span className="text-[#FF4500] mr-2">{nextSectionNum()}</span>
                    Open Questions for Clarification
                  </h2>
                  <ul className="mt-2.5 list-disc list-inside space-y-1.5 text-sm text-slate-600">
                    {openQuestions.map((a) => (
                      <li key={a.id}>{a.question_to_ask}</li>
                    ))}
                  </ul>
                </section>
              )}

              <section className="proposal-section">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  <span className="text-[#FF4500] mr-2">{nextSectionNum()}</span>
                  Estimated Timeline &amp; Next Steps
                </h2>
                <p className="mt-2.5 text-sm text-slate-600">
                  <span className="font-semibold text-slate-900">Est. Duration:</span>{' '}
                  ~{estimatedWeeks} {estimatedWeeks === 1 ? 'week' : 'weeks'} ({coreHours} hrs @
                  ~17–20 hrs/week)
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { step: 'Step 1', label: 'Kickoff & confirm open questions' },
                    { step: 'Step 2', label: 'Design & copy' },
                    { step: 'Step 3', label: 'Build & QA' },
                    { step: 'Step 4', label: 'Launch' },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 flex flex-col items-center text-center"
                    >
                      <div className="text-xs font-bold uppercase tracking-wider text-[#FF4500]">
                        {item.step}
                      </div>
                      <div className="mt-2 flex-1 flex items-center justify-center text-sm font-semibold text-slate-900 leading-snug">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Subtle Document Footer */}
            <div className="mt-10 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>Valid for 30 days</span>
              <span>
                Generated with <strong className="text-slate-600">myPPP</strong>
              </span>
            </div>
          </div>
        </article>
      </main>

      {/* Sticky Dark Footer Actions */}
      <footer className="no-print fixed bottom-0 inset-x-0 bg-[#25303B]/95 backdrop-blur border-t border-[#344250] z-30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="px-5 py-2.5 rounded-xl bg-[#1D252D] border border-[#344250] hover:border-white text-white text-sm font-semibold transition"
          >
            Copy Summary
          </button>
          <button
            type="button"
            onClick={handleSavePdf}
            className="px-5 py-2.5 rounded-xl bg-[#FF4500] hover:bg-[#FF5E22] text-white text-sm font-semibold transition shadow-lg shadow-[#FF4500]/20"
          >
            Save as PDF
          </button>
        </div>
      </footer>
    </div>
  );
}
