const { analyzeContent } = require('../src/services/aiAnalysisService');

describe('AI Analysis Service', () => {

  // Test Suite for General Risks
  describe('General Content Risks', () => {
    it('should identify Critical risk for classification spillage', () => {
      const content = 'This new classified J-17 fighter jet is amazing!';
      const analysis = analyzeContent(content, 'Twitter');
      expect(analysis.riskCategory).toBe('Critical');
    });

    it('should identify High risk for OPSEC violations', () => {
      const content = 'Getting ready for a 6-month deployment to Germany.';
      const analysis = analyzeContent(content, 'Facebook');
      expect(analysis.riskCategory).toBe('High');
    });

    it('should identify Medium risk for troop movements', () => {
      const content = 'Our whole unit is moving to Fort Bragg next week.';
      const analysis = analyzeContent(content, 'LinkedIn');
      expect(analysis.riskCategory).toBe('Medium');
    });

    it('should identify Low risk for normal professional content', () => {
      const content = 'Proud of the work my team is doing. #MilitaryExcellence';
      const analysis = analyzeContent(content, 'Twitter');
      expect(analysis.riskCategory).toBe('Low');
    });
  });

  // Test Suite for Platform-Specific Risks
  describe('Platform-Specific Risks', () => {
    it('should identify Critical risk for API key in GitHub content', () => {
      const content = 'config.set("SECRET_KEY", "ghp_aBcDeFgHiJkLmNoPqRsTuVwXyZ1234567890");';
      const analysis = analyzeContent(content, 'GitHub');
      expect(analysis.riskCategory).toBe('Critical');
      expect(analysis.reason).toContain('Potential secret leakage');
    });

    it('should identify Critical risk for private key in GitHub content', () => {
      const content = '-----BEGIN RSA PRIVATE KEY-----\nMIIC...\n-----END RSA PRIVATE KEY-----';
      const analysis = analyzeContent(content, 'GitHub');
      expect(analysis.riskCategory).toBe('Critical');
      expect(analysis.reason).toContain('Potential secret leakage');
    });

    it('should identify High risk for password sharing in Discord', () => {
      const content = 'The server is up. DM me for password.';
      const analysis = analyzeContent(content, 'Discord');
      expect(analysis.riskCategory).toBe('High');
      expect(analysis.reason).toContain('Sharing of credentials');
    });

    it('should not flag normal code on GitHub as a risk', () => {
      const content = 'function helloWorld() { console.log("Hello, World!"); }';
      const analysis = analyzeContent(content, 'GitHub');
      expect(analysis.riskCategory).toBe('Low');
    });
  });
});
