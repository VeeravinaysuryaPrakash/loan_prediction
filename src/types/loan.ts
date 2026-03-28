export interface LoanApplication {
  // Personal Information
  gender: 'male' | 'female';
  married: 'yes' | 'no';
  dependents: '0' | '1' | '2' | '3+';
  education: 'graduate' | 'not_graduate';
  
  // Financial Information
  selfEmployed: 'yes' | 'no';
  applicantIncome: number;
  coapplicantIncome: number;
  
  // Credit Information
  creditHistory: 'good' | 'bad';
  propertyArea: 'urban' | 'semiurban' | 'rural';
  
  // Additional Information
  age: number;
  employmentYears: number;
  existingLoans: number;
  
  // Loan Details
  loanAmount: number;
  loanTerm: number;
  loanPurpose: 'education' | 'home' | 'business' | 'personal' | 'vehicle';
  
  // Asset & Collateral Info
  propertyOwnership: 'yes' | 'no';
  propertyValue: number;
  vehicleOwnership: 'yes' | 'no';
  vehicleValue: number;
  
  // Bank & Account Details
  accountType: 'savings' | 'current';
  accountVintage: number;
  avgMonthlyBalance: number;
  
  // Document Upload (optional)
  documentUploaded: boolean;
  
  // Terms
  termsAccepted: boolean;
}

export interface PredictionResult {
  approved: boolean;
  confidence: number;
  factors: {
    name: string;
    impact: 'positive' | 'negative' | 'neutral';
    description: string;
    weight: number;
  }[];
  suggestions: string[];
}
