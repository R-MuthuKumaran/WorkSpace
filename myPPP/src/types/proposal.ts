export type ScreenId = 'brief' | 'review' | 'proposal';

export type CurrencyCode = 'USD($)' | 'EUR(€)' | 'GBP(£)' | 'INR(₹)';

export type Explicitness = 'direct' | 'indirect';
export type RequirementType = 'tangible' | 'intangible';
export type AmbiguityResolution = 'pending' | 'ask_client' | 'add_assumption' | 'out_of_scope';
export type AmbiguitySeverity = 'high' | 'medium' | 'low';
export type ValueAddCategory =
  | 'Conversion'
  | 'Trust'
  | 'Retention'
  | 'SEO'
  | 'Operations'
  | 'UX'
  | 'Performance'
  | 'Branding';

export const VALUE_ADD_CATEGORIES: ValueAddCategory[] = [
  'Conversion',
  'Trust',
  'Retention',
  'SEO',
  'Operations',
  'UX',
  'Performance',
  'Branding',
];

export const CURRENCIES: { code: CurrencyCode; label: string; symbol: string }[] = [
  { code: 'USD($)', label: 'USD ($)', symbol: '$' },
  { code: 'EUR(€)', label: 'EUR (€)', symbol: '€' },
  { code: 'GBP(£)', label: 'GBP (£)', symbol: '£' },
  { code: 'INR(₹)', label: 'INR (₹)', symbol: '₹' },
];

export interface AIRequirement {
  id: string;
  title: string;
  description: string;
  explicitness: Explicitness;
  type: RequirementType;
  source_quote: string;
  estimated_hours: number;
}

export interface AIAmbiguity {
  id: string;
  gap_title: string;
  risk_note: string;
  question_to_ask: string;
  suggested_assumption: string;
  source_quote: string;
  severity: AmbiguitySeverity;
}

export interface AIRecommendation {
  id: string;
  title: string;
  category: ValueAddCategory;
  client_value: string;
  estimated_hours: number;
}

export interface AnalysisResponse {
  project_title: string;
  client_name: string;
  overview_summary: string;
  requirements: AIRequirement[];
  ambiguities: AIAmbiguity[];
  recommendations: AIRecommendation[];
}

export interface RequirementItem extends AIRequirement {
  included: boolean;
  origin: 'ai' | 'manual';
}

export interface AmbiguityItem extends AIAmbiguity {
  resolution: AmbiguityResolution;
  origin: 'ai' | 'manual';
}

export interface RecommendationItem extends AIRecommendation {
  included_as_addon: boolean;
  origin: 'ai' | 'manual';
}

export interface SampleBriefFile {
  id: string;
  label: string;
  brief_text: string;
  analysis: AnalysisResponse;
}

export interface AppState {
  screen: ScreenId;
  briefText: string;
  hourlyRate: number;
  currency: CurrencyCode;
  projectTitle: string;
  clientName: string;
  overviewSummary: string;
  preparedBy: string;
  preparedFor: string;
  requirements: RequirementItem[];
  ambiguities: AmbiguityItem[];
  recommendations: RecommendationItem[];
}
