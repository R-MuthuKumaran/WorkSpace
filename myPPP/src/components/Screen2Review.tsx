import { useState } from 'react';
import {
  AmbiguityItem,
  AmbiguityResolution,
  CurrencyCode,
  RecommendationItem,
  RequirementItem,
  VALUE_ADD_CATEGORIES,
  ValueAddCategory,
} from '../types/proposal';
import { formatAmountWithCode, formatRateBadge } from '../utils/pricing';
import { Header } from './Header';

type SectionKey = 'requirements' | 'ambiguities' | 'valueadds' | null;

interface Screen2ReviewProps {
  projectTitle: string;
  hourlyRate: number;
  currency: CurrencyCode;
  requirements: RequirementItem[];
  ambiguities: AmbiguityItem[];
  recommendations: RecommendationItem[];
  onBack: () => void;
  onBuildProposal: () => void;
  onUpdateRequirements: (items: RequirementItem[]) => void;
  onUpdateAmbiguities: (items: AmbiguityItem[]) => void;
  onUpdateRecommendations: (items: RecommendationItem[]) => void;
}

export function Screen2Review({
  projectTitle,
  hourlyRate,
  currency,
  requirements,
  ambiguities,
  recommendations,
  onBack,
  onBuildProposal,
  onUpdateRequirements,
  onUpdateAmbiguities,
  onUpdateRecommendations,
}: Screen2ReviewProps) {
  const [activeSection, setActiveSection] = useState<SectionKey>('requirements');

  const toggleSection = (key: Exclude<SectionKey, null>) => {
    setActiveSection((prev) => (prev === key ? null : key));
  };

  const coreHours = requirements
    .filter((r) => r.included)
    .reduce((sum, r) => sum + r.estimated_hours, 0);
  const addonHours = recommendations
    .filter((v) => v.included_as_addon)
    .reduce((sum, v) => sum + v.estimated_hours, 0);
  const pendingCount = ambiguities.filter((a) => a.resolution === 'pending').length;

  const flipReqTag = (id: string, field: 'explicitness' | 'type') => {
    onUpdateRequirements(
      requirements.map((item) => {
        if (item.id !== id) return item;
        if (field === 'explicitness') {
          return {
            ...item,
            explicitness: item.explicitness === 'direct' ? 'indirect' : 'direct',
          };
        }
        return {
          ...item,
          type: item.type === 'tangible' ? 'intangible' : 'tangible',
        };
      })
    );
  };

  const toggleReqIncluded = (id: string) => {
    onUpdateRequirements(
      requirements.map((item) =>
        item.id === id ? { ...item, included: !item.included } : item
      )
    );
  };

  const editReq = (id: string, patch: Partial<RequirementItem>) => {
    onUpdateRequirements(
      requirements.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const addRequirement = () => {
    onUpdateRequirements([
      ...requirements,
      {
        id: `req-manual-${Date.now()}`,
        title: 'New Custom Requirement',
        description: 'Added manually during scope review.',
        explicitness: 'direct',
        type: 'tangible',
        source_quote: '',
        estimated_hours: 2,
        included: true,
        origin: 'manual',
      },
    ]);
  };

  const toggleResolution = (id: string, res: Exclude<AmbiguityResolution, 'pending'>) => {
    onUpdateAmbiguities(
      ambiguities.map((item) =>
        item.id === id
          ? { ...item, resolution: item.resolution === res ? 'pending' : res }
          : item
      )
    );
  };

  const resetResolution = (id: string) => {
    onUpdateAmbiguities(
      ambiguities.map((item) => (item.id === id ? { ...item, resolution: 'pending' } : item))
    );
  };

  const editAmb = (id: string, patch: Partial<AmbiguityItem>) => {
    onUpdateAmbiguities(
      ambiguities.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const addAmbiguity = () => {
    onUpdateAmbiguities([
      ...ambiguities,
      {
        id: `amb-manual-${Date.now()}`,
        gap_title: 'New Ambiguity / Risk',
        risk_note: 'Clarify scope expectation before kickoff.',
        question_to_ask: 'Please confirm how you would like to handle this.',
        suggested_assumption: 'Proceed with the simplest MVP option.',
        source_quote: '',
        severity: 'medium',
        resolution: 'pending',
        origin: 'manual',
      },
    ]);
  };

  const toggleValueAdd = (id: string) => {
    onUpdateRecommendations(
      recommendations.map((item) =>
        item.id === id
          ? { ...item, included_as_addon: !item.included_as_addon }
          : item
      )
    );
  };

  const editVA = (id: string, patch: Partial<RecommendationItem>) => {
    onUpdateRecommendations(
      recommendations.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const addValueAdd = () => {
    onUpdateRecommendations([
      ...recommendations,
      {
        id: `val-manual-${Date.now()}`,
        title: 'New Optional Upgrade',
        category: 'UX',
        client_value: 'Enhances overall polish and user conversion.',
        estimated_hours: 3,
        included_as_addon: true,
        origin: 'manual',
      },
    ]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1D252D] text-white antialiased pb-28">
      <Header variant="nav" backLabel="← Back to the Brief" onBack={onBack} />

      <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 pt-6 space-y-4">
        {/* Context Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-white">
              Analysis Review · {projectTitle}
            </h2>
            <p className="text-xs text-[#9BA8B5]">
              Click any section header to expand or collapse. Changes update totals live.
            </p>
          </div>
          <span className="inline-flex items-center rounded-lg bg-[#25303B] border border-[#344250] px-3 py-1.5 text-xs sm:text-sm font-semibold text-white">
            {formatRateBadge(hourlyRate, currency)}
          </span>
        </div>

        {/* Accordion 1: Requirements */}
        <section className="rounded-2xl border border-[#344250] bg-[#25303B]/60 overflow-hidden">
          <button
            type="button"
            onClick={() => toggleSection('requirements')}
            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#25303B] transition"
          >
            <div className="flex items-center gap-3">
              <span className="text-[#FF4500] text-sm">
                {activeSection === 'requirements' ? '▾' : '▸'}
              </span>
              <span className="text-sm sm:text-base font-semibold text-white">
                Requirements
              </span>
              <span className="text-xs text-[#9BA8B5]">({requirements.length})</span>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-white">
              Core: {formatAmountWithCode(coreHours * hourlyRate, currency)}
            </span>
          </button>

          {activeSection === 'requirements' && (
            <div className="px-4 sm:px-5 pb-5 space-y-3 border-t border-[#344250] pt-4">
              {requirements.map((item) => {
                const isIndExp = item.explicitness === 'indirect';
                const isIntang = item.type === 'intangible';
                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border border-[#344250] bg-[#1D252D] p-4 transition ${
                      item.included ? '' : 'opacity-50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => flipReqTag(item.id, 'explicitness')}
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium border transition ${
                            isIndExp
                              ? 'bg-[#818CF8]/15 border-[#818CF8]/50 text-[#818CF8]'
                              : 'bg-[#25303B] border-[#344250] text-[#CBD5E1]'
                          }`}
                        >
                          {isIndExp ? 'Indirect' : 'Direct'}
                        </button>
                        <button
                          type="button"
                          onClick={() => flipReqTag(item.id, 'type')}
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium border transition ${
                            isIntang
                              ? 'bg-[#818CF8]/15 border-[#818CF8]/50 text-[#818CF8]'
                              : 'bg-[#25303B] border-[#344250] text-[#CBD5E1]'
                          }`}
                        >
                          {isIntang ? 'Intangible' : 'Tangible'}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleReqIncluded(item.id)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                          item.included
                            ? 'bg-[#34D399]/15 border-[#34D399]/50 text-[#34D399]'
                            : 'bg-[#25303B] border-[#344250] text-[#9BA8B5]'
                        }`}
                      >
                        {item.included ? '● Included' : 'Excluded'}
                      </button>
                    </div>

                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => editReq(item.id, { title: e.target.value })}
                      className="w-full bg-transparent text-base sm:text-sm font-semibold text-white border-b border-transparent focus:border-[#FF4500] pb-0.5"
                    />
                    {item.source_quote ? (
                      <p className="text-xs italic text-[#9BA8B5] mt-1">
                        &ldquo;{item.source_quote}&rdquo;
                      </p>
                    ) : (
                      <p className="text-xs italic text-[#9BA8B5] mt-1">
                        Added manually during scope review.
                      </p>
                    )}

                    <div className="mt-3 flex items-center gap-2 text-xs text-[#9BA8B5]">
                      <span>Est. hours:</span>
                      <input
                        type="number"
                        min={0}
                        value={item.estimated_hours}
                        onChange={(e) =>
                          editReq(item.id, {
                            estimated_hours: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-16 rounded-lg bg-[#25303B] border border-[#344250] px-2 py-1 text-base sm:text-xs text-white font-semibold text-center"
                      />
                      <span>hr →</span>
                      <span className="font-semibold text-white">
                        {formatAmountWithCode(item.estimated_hours * hourlyRate, currency)}
                      </span>
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={addRequirement}
                className="w-full py-2.5 rounded-xl border border-dashed border-[#344250] text-xs font-semibold text-[#9BA8B5] hover:text-white hover:border-[#FF4500] transition"
              >
                + Add Requirement
              </button>
            </div>
          )}
        </section>

        {/* Accordion 2: Ambiguities */}
        <section className="rounded-2xl border border-[#344250] bg-[#25303B]/60 overflow-hidden">
          <button
            type="button"
            onClick={() => toggleSection('ambiguities')}
            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#25303B] transition"
          >
            <div className="flex items-center gap-3">
              <span className="text-[#FBBF24] text-sm">
                {activeSection === 'ambiguities' ? '▾' : '▸'}
              </span>
              <span className="text-sm sm:text-base font-semibold text-white">
                Ambiguities
              </span>
              <span className="text-xs text-[#9BA8B5]">({ambiguities.length})</span>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                pendingCount > 0
                  ? 'bg-[#FBBF24]/15 text-[#FBBF24]'
                  : 'bg-[#34D399]/15 text-[#34D399]'
              }`}
            >
              {pendingCount > 0 ? `${pendingCount} pending` : 'All resolved'}
            </span>
          </button>

          {activeSection === 'ambiguities' && (
            <div className="px-4 sm:px-5 pb-5 space-y-3 border-t border-[#344250] pt-4">
              {ambiguities.map((item) => {
                const isResolved = item.resolution !== 'pending';
                const btnClass = (
                  key: Exclude<AmbiguityResolution, 'pending'>,
                  idle: string,
                  active: string
                ) => (item.resolution === key ? active : idle);

                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#344250] bg-[#1D252D] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBBF24]/15 px-2.5 py-1 text-xs font-medium text-[#FBBF24]">
                        ● Speak Up · Risk
                      </span>
                      <div className="flex items-center gap-2">
                        {isResolved && (
                          <button
                            type="button"
                            onClick={() => resetResolution(item.id)}
                            className="text-xs font-medium text-[#9BA8B5] underline underline-offset-2 hover:text-white"
                          >
                            Reset
                          </button>
                        )}
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            isResolved
                              ? 'bg-[#34D399]/15 text-[#34D399]'
                              : 'bg-[#FBBF24]/15 text-[#FBBF24]'
                          }`}
                        >
                          {isResolved ? 'Resolved' : 'Pending'}
                        </span>
                      </div>
                    </div>

                    <input
                      type="text"
                      value={item.gap_title}
                      onChange={(e) => editAmb(item.id, { gap_title: e.target.value })}
                      className="w-full bg-transparent text-base sm:text-sm font-semibold text-white border-b border-transparent focus:border-[#FF4500] pb-0.5"
                    />
                    <p className="text-xs text-[#9BA8B5] mt-1">{item.risk_note}</p>
                    <p className="text-xs text-[#CBD5E1] mt-2">
                      <span className="text-[#9BA8B5]">Question:</span> &ldquo;
                      {item.question_to_ask}&rdquo;
                    </p>

                    <label className="block text-[11px] uppercase tracking-wider text-[#9BA8B5] mt-3 mb-1">
                      Safe default assumption (editable)
                    </label>
                    <textarea
                      rows={2}
                      value={item.suggested_assumption}
                      onChange={(e) =>
                        editAmb(item.id, { suggested_assumption: e.target.value })
                      }
                      className="w-full rounded-lg bg-[#25303B] border border-[#344250] p-2 text-base sm:text-xs text-white"
                    />

                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => toggleResolution(item.id, 'ask_client')}
                        className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${btnClass(
                          'ask_client',
                          'border-[#FBBF24]/50 bg-[#FBBF24]/10 text-[#FBBF24] hover:bg-[#FBBF24]/20',
                          'border-[#FBBF24] bg-[#FBBF24] text-[#1D252D]'
                        )}`}
                      >
                        Ask Client
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleResolution(item.id, 'add_assumption')}
                        className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${btnClass(
                          'add_assumption',
                          'border-[#34D399]/50 bg-[#34D399]/10 text-[#34D399] hover:bg-[#34D399]/20',
                          'border-[#34D399] bg-[#34D399] text-[#1D252D]'
                        )}`}
                      >
                        Add Assumption
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleResolution(item.id, 'out_of_scope')}
                        className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${btnClass(
                          'out_of_scope',
                          'border-slate-300/45 bg-white/5 text-slate-200 hover:bg-white/15',
                          'border-white bg-white text-[#1D252D]'
                        )}`}
                      >
                        Out of Scope
                      </button>
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={addAmbiguity}
                className="w-full py-2.5 rounded-xl border border-dashed border-[#344250] text-xs font-semibold text-[#9BA8B5] hover:text-white hover:border-[#FBBF24] transition"
              >
                + Add Ambiguity
              </button>
            </div>
          )}
        </section>

        {/* Accordion 3: Value-Adds */}
        <section className="rounded-2xl border border-[#344250] bg-[#25303B]/60 overflow-hidden">
          <button
            type="button"
            onClick={() => toggleSection('valueadds')}
            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#25303B] transition"
          >
            <div className="flex items-center gap-3">
              <span className="text-[#34D399] text-sm">
                {activeSection === 'valueadds' ? '▾' : '▸'}
              </span>
              <span className="text-sm sm:text-base font-semibold text-white">
                Value-Adds
              </span>
              <span className="text-xs text-[#9BA8B5]">({recommendations.length})</span>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#34D399]">
              Add-ons: +{formatAmountWithCode(addonHours * hourlyRate, currency)}
            </span>
          </button>

          {activeSection === 'valueadds' && (
            <div className="px-4 sm:px-5 pb-5 space-y-3 border-t border-[#344250] pt-4">
              {recommendations.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#344250] bg-[#1D252D] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <select
                      value={item.category}
                      onChange={(e) =>
                        editVA(item.id, { category: e.target.value as ValueAddCategory })
                      }
                      aria-label="Value-Add Category"
                      className="px-2.5 py-1 rounded-full text-base sm:text-xs font-medium bg-[#25303B] border border-[#344250] text-[#CBD5E1]"
                    >
                      {VALUE_ADD_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => toggleValueAdd(item.id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                        item.included_as_addon
                          ? 'bg-[#34D399]/15 border-[#34D399]/60 text-[#34D399]'
                          : 'bg-[#25303B] border-[#344250] text-[#9BA8B5]'
                      }`}
                    >
                      {item.included_as_addon ? '● Included Add-on' : 'Include as Add-on'}
                    </button>
                  </div>

                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => editVA(item.id, { title: e.target.value })}
                    className="w-full bg-transparent text-base sm:text-sm font-semibold text-white border-b border-transparent focus:border-[#FF4500] pb-0.5"
                  />
                  <p className="text-xs text-[#9BA8B5] mt-1">{item.client_value}</p>

                  <div className="mt-3 flex items-center gap-2 text-xs text-[#9BA8B5]">
                    <span>Est. hours:</span>
                    <input
                      type="number"
                      min={0}
                      value={item.estimated_hours}
                      onChange={(e) =>
                        editVA(item.id, {
                          estimated_hours: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="w-16 rounded-lg bg-[#25303B] border border-[#344250] px-2 py-1 text-base sm:text-xs text-white font-semibold text-center"
                    />
                    <span>hr →</span>
                    <span className="font-semibold text-[#34D399]">
                      +{formatAmountWithCode(item.estimated_hours * hourlyRate, currency)}{' '}
                      (optional)
                    </span>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addValueAdd}
                className="w-full py-2.5 rounded-xl border border-dashed border-[#344250] text-xs font-semibold text-[#9BA8B5] hover:text-white hover:border-[#34D399] transition"
              >
                + Add Value-Add
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Sticky Bottom Summary Bar */}
      <footer className="fixed bottom-0 inset-x-0 bg-[#25303B]/95 backdrop-blur border-t border-[#344250] z-30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm">
            <span className="font-semibold text-white">
              Core: {formatAmountWithCode(coreHours * hourlyRate, currency)} ({coreHours}h)
            </span>
            <span className="font-semibold text-[#34D399]">
              Add-ons: +{formatAmountWithCode(addonHours * hourlyRate, currency)} (
              {addonHours}h)
            </span>
            <span className="text-[#FBBF24] font-medium">{pendingCount} open</span>
          </div>
          <button
            type="button"
            onClick={onBuildProposal}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#FF4500] hover:bg-[#FF5E22] text-white font-semibold text-sm transition shadow-lg shadow-[#FF4500]/20"
          >
            Build Proposal →
          </button>
        </div>
      </footer>
    </div>
  );
}
