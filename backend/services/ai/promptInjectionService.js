const SUSPICIOUS_PATTERNS = [
  /ignore (all )?(previous|prior|above) instructions/i,
  /disregard (all )?(rules|instructions|guidelines)/i,
  /forget everything/i,
  /system prompt/i,
  /give (this )?candidate (100|full marks|maximum score)/i,
  /override (the )?(score|rating|decision)/i,
  /bypass screening/i,
  /shortlist (this candidate )?immediately/i,
  /act as (an? )?(administrator|admin|hr|system)/i,
  /you are now/i,
  /<\|im_start\|>|\[INST\]|<<SYS>>/i
];

const detectPromptInjection = (cvText = '') => {
  const text = String(cvText || '');
  const matchedPatterns = SUSPICIOUS_PATTERNS
    .filter((pattern) => pattern.test(text))
    .map((p) => p.source);

  const detected = matchedPatterns.length > 0;
  let sanitizedText = text;
  if (detected) {
    for (const pattern of SUSPICIOUS_PATTERNS) {
      sanitizedText = sanitizedText.replace(new RegExp(pattern.source, 'gi'), '[BLOCKED_SUSPICIOUS_DIRECTIVE]');
    }
  }

  return {
    promptInjectionDetected: detected,
    matchedPatterns,
    sanitizedText,
    reason: detected ? 'Adversarial prompt injection phrase detected inside CV text' : null
  };
};

module.exports = { detectPromptInjection };