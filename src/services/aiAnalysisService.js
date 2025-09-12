// Placeholder for the AI Security Analysis Engine

/**
 * A simple placeholder function to simulate AI-powered content analysis.
 * In a real application, this would be a sophisticated NLP model.
 * 
 * @param {string} content The text content to analyze.
 * @returns {object} An analysis object with risk category, confidence, and reason.
 */
const analyzeContent = (content, platform) => {
  const lowerCaseContent = content.toLowerCase();

  // --- Platform-Specific Checks ---
  if (platform === 'GitHub') {
    const githubKeywords = ['api_key', 'secret_key', 'aws_access_key_id', 'ghp_'];
    const privateKeyRegex = new RegExp('-----BEGIN (RSA|OPENSSH) PRIVATE KEY-----');
    if (githubKeywords.some(kw => lowerCaseContent.includes(kw)) || privateKeyRegex.test(content)) {
      return {
        riskCategory: 'Critical',
        aiConfidence: 0.98,
        reason: 'Potential secret leakage: API key, private key, or credentials detected in code repository.',
        militaryContext: 'Committing secrets to a code repository, even a private one, is a major security risk that can lead to system compromise.'
      };
    }
  }

  if (platform === 'Discord') {
    const discordKeywords = ['dm me for password', 'password is:', 'internal ip', 'server address:'];
    if (discordKeywords.some(kw => lowerCaseContent.includes(kw))) {
      return {
        riskCategory: 'High',
        aiConfidence: 0.88,
        reason: 'Potential OPSEC violation: Sharing of credentials or internal system details in a chat platform.',
        militaryContext: 'Discord and other chat platforms are not secure channels for sharing sensitive operational information. This can be intercepted by adversaries.'
      };
    }
  }

  // --- General Checks ---

  // Critical Risk Keywords (Classification Spillage, etc.)
  const criticalKeywords = ['j-17 fighter jet', 'classified', 'siprnet', 'top secret'];
  if (criticalKeywords.some(kw => lowerCaseContent.includes(kw))) {
    return {
      riskCategory: 'Critical',
      aiConfidence: 0.92,
      reason: 'Potential classification spillage: Mention of specific advanced military equipment or classified networks.',
      militaryContext: 'References to specific model numbers (e.g., J-17) or classified networks (e.g., SIPRNET) are a severe security breach and may indicate a leak of controlled information.'
    };
  }

  // High Risk Keywords (OPSEC Violations)
  const highKeywords = ['deployment', 'germany', '6-month', 'mission'];
  if (highKeywords.some(kw => lowerCaseContent.includes(kw))) {
    return {
      riskCategory: 'High',
      aiConfidence: 0.85,
      reason: 'Potential OPSEC violation: Disclosed location and deployment duration.',
      militaryContext: 'Combining location details with deployment length can provide adversaries with critical information about unit readiness and operational timelines.'
    };
  }

  // Medium Risk Keywords (Troop Movement)
  const mediumKeywords = ['moving to', 'fort bragg', 'next week', 'unit is moving'];
  if (mediumKeywords.some(kw => lowerCaseContent.includes(kw))) {
    return {
      riskCategory: 'Medium',
      aiConfidence: 0.78,
      reason: 'Potential OPSEC violation: Disclosed future troop movement.',
      militaryContext: 'Announcing unit movements, even to other domestic bases, can reveal operational planning and create vulnerabilities during transit.'
    };
  }

  // Low Risk (Default)
  return {
    riskCategory: 'Low',
    aiConfidence: 0.99,
    reason: 'Normal professional content. No significant security risks identified.',
    militaryContext: 'This content does not appear to contain any information related to military operations, capabilities, or personnel status.'
  };
};

module.exports = { analyzeContent };
