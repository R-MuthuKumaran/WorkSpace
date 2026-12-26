import { describe, expect, it } from 'vitest';
import { AppState } from '../types/proposal';
import { buildPdfFilename, buildProposalSummaryText } from './proposalExport';

const baseState: AppState = {
  screen: 'proposal',
  briefText: 'Sample brief',
  hourlyRate: 85,
  currency: 'USD($)',
  projectTitle: 'PulseLoop AI Ring — Landing Page',
  clientName: 'PulseLoop Team',
  overviewSummary: 'A conversion-focused landing page.',
  preparedBy: 'Studio Alpha',
  preparedFor: 'PulseLoop Team',
  requirements: [
    {
      id: 'r1',
      title: 'Hero Section',
      description: 'Hero',
      explicitness: 'direct',
      type: 'tangible',
      source_quote: '',
      estimated_hours: 6,
      included: true,
      origin: 'ai',
    },
    {
      id: 'r2',
      title: 'Excluded Item',
      description: 'Excluded',
      explicitness: 'indirect',
      type: 'tangible',
      source_quote: '',
      estimated_hours: 10,
      included: false,
      origin: 'ai',
    },
  ],
  ambiguities: [
    {
      id: 'a1',
      gap_title: 'Stripe Deposit',
      risk_note: 'Adds payment logic',
      question_to_ask: 'Free waitlist or $10 deposit?',
      suggested_assumption: 'Free email waitlist only.',
      source_quote: '',
      severity: 'high',
      resolution: 'out_of_scope',
      origin: 'ai',
    },
    {
      id: 'a2',
      gap_title: 'Disclaimer',
      risk_note: 'Legal phrasing',
      question_to_ask: 'Confirm wellness disclaimer copy.',
      suggested_assumption: 'Standard wellness disclaimer.',
      source_quote: '',
      severity: 'medium',
      resolution: 'ask_client',
      origin: 'ai',
    },
  ],
  recommendations: [
    {
      id: 'v1',
      title: 'Finish Switcher',
      category: 'Conversion',
      client_value: 'Boosts signups',
      estimated_hours: 4,
      included_as_addon: true,
      origin: 'ai',
    },
  ],
};

describe('proposalExport utilities', () => {
  it('builds plain-text summary with only included items and resolved ambiguities', () => {
    const text = buildProposalSummaryText(baseState);
    expect(text).toContain('PulseLoop AI Ring — Landing Page Proposal');
    expect(text).toContain('Prepared by: Studio Alpha | For: PulseLoop Team');
    expect(text).toContain('Core Investment: 510 USD($) (6 hr @ 85 USD($) / hr)');
    expect(text).toContain('Optional Add-Ons: +340 USD($) (4 hr)');
    expect(text).toContain('- Hero Section (6h, $510)');
    expect(text).not.toContain('Excluded Item');
    expect(text).toContain('Out of Scope:\n- Stripe Deposit');
    expect(text).toContain('Open Questions:\n- Confirm wellness disclaimer copy.');
  });

  it('generates clean PDF filenames', () => {
    expect(buildPdfFilename('PulseLoop Team')).toBe('myPPP-PulseLoop-Team-Proposal');
    expect(buildPdfFilename('Maison Dorée')).toBe('myPPP-Maison-Dor-e-Proposal');
    expect(buildPdfFilename('')).toBe('myPPP-Client-Proposal');
  });
});
