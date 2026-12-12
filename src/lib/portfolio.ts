/** Replaces `{yearsOfExperience}` in person.summary with the computed label. */
export function formatPersonSummary(
  yearsLabel: string,
  template: string,
): string {
  return template.replace("{yearsOfExperience}", yearsLabel);
}