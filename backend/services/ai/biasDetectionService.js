const checkBiasIndicators = (anonymisedText = '', aiScore = 0, rawText = '') => {
  const flags = [];
  const trimmed = String(anonymisedText || '').trim();
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;

  if (wordCount < 40) {
    flags.push('Very low content length - possible incomplete CV');
  }
  if (aiScore >= 95 && wordCount < 90) {
    flags.push('Potential keyword stuffing detected');
  }

  // Flag if raw CV included demographic identifiers that were redacted prior to scoring
  if (rawText && /\b(date of birth|dob|gender|male|female|marital status|religion|nationality)\b/i.test(rawText)) {
    flags.push('Protected characteristic terms redacted prior to AI scoring for fairness');
  }

  return flags;
};

module.exports = { checkBiasIndicators };