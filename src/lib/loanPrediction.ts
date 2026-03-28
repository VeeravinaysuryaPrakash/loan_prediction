import { LoanApplication, PredictionResult } from '@/types/loan';

/**
 * Simulated Random Forest Classifier based on loan_data.csv patterns
 * 
 * Dataset Statistics (381 records):
 * - Overall Approval Rate: ~68.5% (Y: 261, N: 120)
 * - Credit History = 1: ~79% approval rate
 * - Credit History = 0: ~8% approval rate (strongest predictor)
 * - Semiurban: ~76% approval rate
 * - Urban: ~69% approval rate  
 * - Rural: ~55% approval rate
 * - Graduate: ~70% approval rate
 * - Not Graduate: ~66% approval rate
 * - Married: ~71% approval rate
 * - Single: ~63% approval rate
 */

// Decision tree thresholds derived from dataset patterns
const CREDIT_HISTORY_WEIGHT = 0.35;
const INCOME_RATIO_WEIGHT = 0.18;
const PROPERTY_AREA_WEIGHT = 0.12;
const ASSET_COLLATERAL_WEIGHT = 0.12;
const BANK_ACCOUNT_WEIGHT = 0.08;
const MARITAL_STATUS_WEIGHT = 0.06;
const EDUCATION_WEIGHT = 0.04;
const EMPLOYMENT_WEIGHT = 0.03;
const DEPENDENTS_WEIGHT = 0.02;

export function predictLoanStatus(application: LoanApplication): PredictionResult {
  const factors: PredictionResult['factors'] = [];
  const suggestions: string[] = [];
  
  // Initialize probability score (base rate from dataset: 68.5%)
  let probability = 0.5;
  
  // === DECISION TREE NODE 1: Credit History (Primary Split) ===
  if (application.creditHistory === 'good') {
    probability += 0.35;
    factors.push({
      name: 'Credit History',
      impact: 'positive',
      description: 'Good credit history (79% approval rate in training data)',
      weight: Math.round(CREDIT_HISTORY_WEIGHT * 100),
    });
  } else {
    probability -= 0.40;
    factors.push({
      name: 'Credit History',
      impact: 'negative',
      description: 'Poor credit history (only 8% approval rate in training data)',
      weight: Math.round(CREDIT_HISTORY_WEIGHT * 100),
    });
    suggestions.push('Credit history is the strongest predictor - work on improving your credit score');
  }

  // === DECISION TREE NODE 2: Income-to-Loan Ratio ===
  const totalIncome = application.applicantIncome + application.coapplicantIncome;
  const monthlyEMI = (application.loanAmount * 1000) / application.loanTerm;
  const incomeToEMIRatio = totalIncome / monthlyEMI;
  
  if (incomeToEMIRatio >= 5) {
    probability += 0.15;
    factors.push({
      name: 'Income-to-EMI Ratio',
      impact: 'positive',
      description: `Excellent ratio (${incomeToEMIRatio.toFixed(1)}x) - strong repayment capacity`,
      weight: Math.round(INCOME_RATIO_WEIGHT * 100),
    });
  } else if (incomeToEMIRatio >= 3) {
    probability += 0.08;
    factors.push({
      name: 'Income-to-EMI Ratio',
      impact: 'positive',
      description: `Good ratio (${incomeToEMIRatio.toFixed(1)}x) - adequate repayment capacity`,
      weight: Math.round(INCOME_RATIO_WEIGHT * 100),
    });
  } else if (incomeToEMIRatio >= 2) {
    factors.push({
      name: 'Income-to-EMI Ratio',
      impact: 'neutral',
      description: `Moderate ratio (${incomeToEMIRatio.toFixed(1)}x) - borderline repayment capacity`,
      weight: Math.round(INCOME_RATIO_WEIGHT * 100),
    });
  } else {
    probability -= 0.12;
    factors.push({
      name: 'Income-to-EMI Ratio',
      impact: 'negative',
      description: `Low ratio (${incomeToEMIRatio.toFixed(1)}x) - insufficient repayment capacity`,
      weight: Math.round(INCOME_RATIO_WEIGHT * 100),
    });
    suggestions.push('Consider a smaller loan amount or longer term to improve income ratio');
  }

  // === DECISION TREE NODE 3: Property Area ===
  if (application.propertyArea === 'semiurban') {
    probability += 0.10;
    factors.push({
      name: 'Property Area',
      impact: 'positive',
      description: 'Semi-urban area (76% approval rate in training data)',
      weight: Math.round(PROPERTY_AREA_WEIGHT * 100),
    });
  } else if (application.propertyArea === 'urban') {
    probability += 0.05;
    factors.push({
      name: 'Property Area',
      impact: 'positive',
      description: 'Urban area (69% approval rate in training data)',
      weight: Math.round(PROPERTY_AREA_WEIGHT * 100),
    });
  } else {
    probability -= 0.05;
    factors.push({
      name: 'Property Area',
      impact: 'negative',
      description: 'Rural area (55% approval rate in training data)',
      weight: Math.round(PROPERTY_AREA_WEIGHT * 100),
    });
  }

  // === DECISION TREE NODE 4: Asset & Collateral ===
  const hasProperty = application.propertyOwnership === 'yes' && application.propertyValue > 0;
  const hasVehicle = application.vehicleOwnership === 'yes' && application.vehicleValue > 0;
  const totalAssetValue = (hasProperty ? application.propertyValue : 0) + (hasVehicle ? application.vehicleValue : 0);
  const loanToAssetRatio = totalAssetValue > 0 ? (application.loanAmount / 10) / totalAssetValue : 0;

  if (hasProperty && hasVehicle) {
    probability += 0.12;
    factors.push({
      name: 'Asset & Collateral',
      impact: 'positive',
      description: `Both property & vehicle owned (₹${totalAssetValue}L total value) - strong collateral`,
      weight: Math.round(ASSET_COLLATERAL_WEIGHT * 100),
    });
  } else if (hasProperty) {
    probability += 0.10;
    factors.push({
      name: 'Asset & Collateral',
      impact: 'positive',
      description: `Property owned (₹${application.propertyValue}L value) - good collateral`,
      weight: Math.round(ASSET_COLLATERAL_WEIGHT * 100),
    });
  } else if (hasVehicle) {
    probability += 0.05;
    factors.push({
      name: 'Asset & Collateral',
      impact: 'positive',
      description: `Vehicle owned (₹${application.vehicleValue}L value) - moderate collateral`,
      weight: Math.round(ASSET_COLLATERAL_WEIGHT * 100),
    });
  } else {
    probability -= 0.05;
    factors.push({
      name: 'Asset & Collateral',
      impact: 'negative',
      description: 'No property or vehicle owned - limited collateral security',
      weight: Math.round(ASSET_COLLATERAL_WEIGHT * 100),
    });
    suggestions.push('Owning assets can strengthen your loan application as collateral');
  }

  // === DECISION TREE NODE 5: Bank Account Details ===
  const hasGoodBankHistory = application.accountVintage >= 3 && application.avgMonthlyBalance >= 20000;
  const hasModerateHistory = application.accountVintage >= 1 && application.avgMonthlyBalance >= 10000;

  if (hasGoodBankHistory) {
    probability += 0.08;
    factors.push({
      name: 'Banking Relationship',
      impact: 'positive',
      description: `${application.accountVintage}+ years account with ₹${application.avgMonthlyBalance.toLocaleString()} avg balance - strong financial behavior`,
      weight: Math.round(BANK_ACCOUNT_WEIGHT * 100),
    });
  } else if (hasModerateHistory) {
    probability += 0.03;
    factors.push({
      name: 'Banking Relationship',
      impact: 'neutral',
      description: `${application.accountVintage} year(s) account with ₹${application.avgMonthlyBalance.toLocaleString()} avg balance - adequate history`,
      weight: Math.round(BANK_ACCOUNT_WEIGHT * 100),
    });
  } else {
    probability -= 0.03;
    factors.push({
      name: 'Banking Relationship',
      impact: 'negative',
      description: 'Limited banking history - consider maintaining higher balance',
      weight: Math.round(BANK_ACCOUNT_WEIGHT * 100),
    });
    suggestions.push('Maintain a higher average balance and longer account history');
  }

  // === DECISION TREE NODE 6: Loan Purpose ===
  // Home and Education loans typically have better approval rates
  if (application.loanPurpose === 'home' || application.loanPurpose === 'education') {
    probability += 0.03;
    factors.push({
      name: 'Loan Purpose',
      impact: 'positive',
      description: `${application.loanPurpose.charAt(0).toUpperCase() + application.loanPurpose.slice(1)} loan - typically favorable purpose`,
      weight: 5,
    });
  } else if (application.loanPurpose === 'business') {
    factors.push({
      name: 'Loan Purpose',
      impact: 'neutral',
      description: 'Business loan - requires additional verification',
      weight: 5,
    });
  } else {
    factors.push({
      name: 'Loan Purpose',
      impact: 'neutral',
      description: `${application.loanPurpose.charAt(0).toUpperCase() + application.loanPurpose.slice(1)} loan`,
      weight: 5,
    });
  }

  // === DECISION TREE NODE 7: Marital Status with Co-applicant ===
  if (application.married === 'yes') {
    probability += 0.05;
    if (application.coapplicantIncome > 0) {
      probability += 0.03;
      factors.push({
        name: 'Marital Status',
        impact: 'positive',
        description: 'Married with co-applicant income (higher combined repayment capacity)',
        weight: Math.round(MARITAL_STATUS_WEIGHT * 100),
      });
    } else {
      factors.push({
        name: 'Marital Status',
        impact: 'positive',
        description: 'Married applicant (71% approval rate in training data)',
        weight: Math.round(MARITAL_STATUS_WEIGHT * 100),
      });
    }
  } else {
    factors.push({
      name: 'Marital Status',
      impact: 'neutral',
      description: 'Single applicant (63% approval rate in training data)',
      weight: Math.round(MARITAL_STATUS_WEIGHT * 100),
    });
    if (application.coapplicantIncome === 0 && incomeToEMIRatio < 3) {
      suggestions.push('Adding a co-applicant could strengthen your application');
    }
  }

  // === DECISION TREE NODE 8: Education ===
  if (application.education === 'graduate') {
    probability += 0.03;
    factors.push({
      name: 'Education',
      impact: 'positive',
      description: 'Graduate education (70% approval rate in training data)',
      weight: Math.round(EDUCATION_WEIGHT * 100),
    });
  } else {
    factors.push({
      name: 'Education',
      impact: 'neutral',
      description: 'Non-graduate (66% approval rate in training data)',
      weight: Math.round(EDUCATION_WEIGHT * 100),
    });
  }

  // === DECISION TREE NODE 9: Self-Employment ===
  if (application.selfEmployed === 'no') {
    probability += 0.02;
    factors.push({
      name: 'Employment Type',
      impact: 'positive',
      description: 'Salaried employee (more stable income verification)',
      weight: Math.round(EMPLOYMENT_WEIGHT * 100),
    });
  } else {
    factors.push({
      name: 'Employment Type',
      impact: 'neutral',
      description: 'Self-employed (requires additional income verification)',
      weight: Math.round(EMPLOYMENT_WEIGHT * 100),
    });
  }

  // === DECISION TREE NODE 10: Dependents ===
  const depCount = application.dependents === '3+' ? 3 : parseInt(application.dependents);
  if (depCount === 0) {
    probability += 0.02;
    factors.push({
      name: 'Dependents',
      impact: 'positive',
      description: 'No dependents (higher disposable income)',
      weight: Math.round(DEPENDENTS_WEIGHT * 100),
    });
  } else if (depCount <= 2) {
    factors.push({
      name: 'Dependents',
      impact: 'neutral',
      description: `${depCount} dependent(s) (moderate family size)`,
      weight: Math.round(DEPENDENTS_WEIGHT * 100),
    });
  } else {
    probability -= 0.02;
    factors.push({
      name: 'Dependents',
      impact: 'negative',
      description: '3+ dependents (higher financial obligations)',
      weight: Math.round(DEPENDENTS_WEIGHT * 100),
    });
  }

  // === BONUS: Document Verification ===
  if (application.documentUploaded) {
    probability += 0.02;
    factors.push({
      name: 'Document Verification',
      impact: 'positive',
      description: 'Supporting documents uploaded for verification',
      weight: 2,
    });
  }

  // Convert probability to confidence score (0-100)
  const randomVariance = (Math.random() - 0.5) * 0.08;
  const finalProbability = Math.max(0, Math.min(1, probability + randomVariance));
  const confidence = Math.round(finalProbability * 100);
  
  // Approval threshold at 50%
  const approved = confidence >= 50;

  if (!approved && suggestions.length === 0) {
    suggestions.push('Review your overall financial profile to identify areas for improvement');
    suggestions.push('Consider reducing loan amount or extending the loan term');
  }

  // Sort factors by weight (feature importance)
  factors.sort((a, b) => b.weight - a.weight);

  return {
    approved,
    confidence,
    factors,
    suggestions: approved ? [] : suggestions,
  };
}
