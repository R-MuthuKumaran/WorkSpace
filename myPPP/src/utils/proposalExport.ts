import { AppState } from '../types/proposal';
import { formatAmountWithCode, formatRateBadge, formatSymbolAmount } from './pricing';

export function buildProposalSummaryText(state: AppState): string {
  const includedReqs = state.requirements.filter((r) => r.included);
  const includedAddons = state.recommendations.filter((r) => r.included_as_addon);
  const assumptions = state.ambiguities.filter((a) => a.resolution === 'add_assumption');
  const outOfScope = state.ambiguities.filter((a) => a.resolution === 'out_of_scope');
  const openQuestions = state.ambiguities.filter((a) => a.resolution === 'ask_client');

  const coreHours = includedReqs.reduce((s, r) => s + r.estimated_hours, 0);
  const addonHours = includedAddons.reduce((s, r) => s + r.estimated_hours, 0);
  const coreTotal = coreHours * state.hourlyRate;
  const addonTotal = addonHours * state.hourlyRate;

  const lines: string[] = [
    `${state.projectTitle} Proposal`,
    `Prepared by: ${state.preparedBy || 'Your Studio Name'} | For: ${state.preparedFor || state.clientName}`,
    `Core Investment: ${formatAmountWithCode(coreTotal, state.currency)} (${coreHours} hr @ ${formatRateBadge(state.hourlyRate, state.currency)})`,
  ];

  if (includedAddons.length > 0) {
    lines.push(`Optional Add-Ons: +${formatAmountWithCode(addonTotal, state.currency)} (${addonHours} hr)`);
  }

  if (includedReqs.length > 0) {
    lines.push('', 'Deliverables:');
    includedReqs.forEach((r) => {
      lines.push(`- ${r.title} (${r.estimated_hours}h, ${formatSymbolAmount(r.estimated_hours * state.hourlyRate, state.currency)})`);
    });
  }

  if (includedAddons.length > 0) {
    lines.push('', 'Optional Value-Add Upgrades:');
    includedAddons.forEach((v) => {
      lines.push(`- ${v.title} (${v.estimated_hours}h, +${formatSymbolAmount(v.estimated_hours * state.hourlyRate, state.currency)})`);
    });
  }

  if (assumptions.length > 0) {
    lines.push('', 'Agreed Assumptions:');
    assumptions.forEach((a) => lines.push(`- ${a.suggested_assumption}`));
  }

  if (outOfScope.length > 0) {
    lines.push('', 'Out of Scope:');
    outOfScope.forEach((a) => lines.push(`- ${a.gap_title}`));
  }

  if (openQuestions.length > 0) {
    lines.push('', 'Open Questions:');
    openQuestions.forEach((a) => lines.push(`- ${a.question_to_ask}`));
  }

  return lines.join('\n');
}

export function buildPdfFilename(clientName: string): string {
  const slug = (clientName || 'Client')
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `myPPP-${slug || 'Client'}-Proposal`;
}
