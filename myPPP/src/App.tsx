import { useEffect, useState } from 'react';
import { Screen1Brief } from './components/Screen1Brief';
import { Screen2Review } from './components/Screen2Review';
import { Screen3Proposal } from './components/Screen3Proposal';
import { Toast } from './components/Toast';
import maisonDoreeRaw from './data/samples/maison-doree.json';
import pulseloopRaw from './data/samples/pulseloop.json';
import {
  AnalysisResponse,
  AppState,
  CurrencyCode,
  SampleBriefFile,
} from './types/proposal';

const STORAGE_KEY = 'myppp_state_v2_1';

const SAMPLES: Record<'maison-doree' | 'pulseloop', SampleBriefFile> = {
  'maison-doree': maisonDoreeRaw as SampleBriefFile,
  pulseloop: pulseloopRaw as SampleBriefFile,
};

const DEFAULT_STATE: AppState = {
  screen: 'brief',
  briefText: '',
  hourlyRate: 85,
  currency: 'USD($)',
  projectTitle: '',
  clientName: '',
  overviewSummary: '',
  preparedBy: 'Your Studio Name',
  preparedFor: '',
  requirements: [],
  ambiguities: [],
  recommendations: [],
};

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

function hydrateAnalysis(
  prev: AppState,
  analysis: AnalysisResponse
): AppState {
  return {
    ...prev,
    screen: 'review',
    projectTitle: analysis.project_title,
    clientName: analysis.client_name,
    overviewSummary: analysis.overview_summary ?? '',
    preparedFor: analysis.client_name,
    requirements: analysis.requirements.map((r) => ({
      ...r,
      included: true,
      origin: 'ai',
    })),
    ambiguities: analysis.ambiguities.map((a) => ({
      ...a,
      resolution: 'pending',
      origin: 'ai',
    })),
    recommendations: analysis.recommendations.map((v) => ({
      ...v,
      included_as_addon: false,
      origin: 'ai',
    })),
  };
}

export default function App() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((current) => (current === msg ? null : current));
    }, 2600);
  };

  const handleLoadSample = (sampleId: 'maison-doree' | 'pulseloop') => {
    const sample = SAMPLES[sampleId];
    setState((prev) => ({ ...prev, briefText: sample.brief_text }));
    showToast(`Loaded sample: ${sample.label}`);
  };

  const handleAnalyze = async () => {
    const trimmed = state.briefText.trim();
    if (!trimmed) {
      showToast('Please paste a brief or pick a sample first.');
      return;
    }

    setIsAnalyzing(true);

    // Zero-API bypass for unedited sample briefs
    const matchedSample = Object.values(SAMPLES).find(
      (s) => s.brief_text.trim() === trimmed
    );

    if (matchedSample) {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setState((prev) => hydrateAnalysis(prev, matchedSample.analysis));
      setIsAnalyzing(false);
      return;
    }

    // Single AI call for custom or edited briefs
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brief_text: trimmed,
          project_type: 'landing_page',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const detail = data?.details ? ` (${data.details})` : '';
        throw new Error((data?.error || 'Failed to analyze brief.') + detail);
      }

      setState((prev) => hydrateAnalysis(prev, data as AnalysisResponse));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Could not analyze brief.';
      showToast(message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <>
      {state.screen === 'brief' && (
        <Screen1Brief
          briefText={state.briefText}
          hourlyRate={state.hourlyRate}
          currency={state.currency}
          isAnalyzing={isAnalyzing}
          onBriefChange={(briefText) => setState((prev) => ({ ...prev, briefText }))}
          onRateChange={(hourlyRate) => setState((prev) => ({ ...prev, hourlyRate }))}
          onCurrencyChange={(currency: CurrencyCode) =>
            setState((prev) => ({ ...prev, currency }))
          }
          onLoadSample={handleLoadSample}
          onAnalyze={handleAnalyze}
        />
      )}

      {state.screen === 'review' && (
        <Screen2Review
          projectTitle={state.projectTitle}
          hourlyRate={state.hourlyRate}
          currency={state.currency}
          requirements={state.requirements}
          ambiguities={state.ambiguities}
          recommendations={state.recommendations}
          onBack={() => setState((prev) => ({ ...prev, screen: 'brief' }))}
          onBuildProposal={() =>
            setState((prev) => ({ ...prev, screen: 'proposal' }))
          }
          onUpdateRequirements={(requirements) =>
            setState((prev) => ({ ...prev, requirements }))
          }
          onUpdateAmbiguities={(ambiguities) =>
            setState((prev) => ({ ...prev, ambiguities }))
          }
          onUpdateRecommendations={(recommendations) =>
            setState((prev) => ({ ...prev, recommendations }))
          }
        />
      )}

      {state.screen === 'proposal' && (
        <Screen3Proposal
          state={state}
          onBack={() => setState((prev) => ({ ...prev, screen: 'review' }))}
          onPreparedByChange={(preparedBy) =>
            setState((prev) => ({ ...prev, preparedBy }))
          }
          onPreparedForChange={(preparedFor) =>
            setState((prev) => ({ ...prev, preparedFor }))
          }
          onToast={showToast}
        />
      )}

      <Toast
        message={toastMsg}
        position={state.screen === 'brief' ? 'bottom' : 'top'}
      />
    </>
  );
}
