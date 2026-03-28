import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Form } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { LoanApplication } from '@/types/loan';
import {
  PersonalInfoSection,
  FinancialInfoSection,
  LoanDetailsSection,
  AssetCollateralSection,
  BankAccountSection,
  DocumentUploadSection,
  TermsSection,
} from '@/components/form-sections';

const formSchema = z.object({
  // Personal Information
  gender: z.enum(['male', 'female']),
  married: z.enum(['yes', 'no']),
  dependents: z.enum(['0', '1', '2', '3+']),
  education: z.enum(['graduate', 'not_graduate']),

  // Financial Information
  selfEmployed: z.enum(['yes', 'no']),
  applicantIncome: z.coerce.number().min(10000, 'Minimum monthly income is ₹10,000'),
  coapplicantIncome: z.coerce.number().min(0, 'Cannot be negative'),
  age: z.coerce.number().min(18, 'Must be at least 18 years old').max(70, 'Maximum age is 70'),
  employmentYears: z.coerce.number().min(0, 'Cannot be negative').max(50, 'Maximum 50 years'),
  existingLoans: z.coerce.number().min(0, 'Cannot be negative').max(10, 'Maximum 10 loans'),

  // Loan Details
  loanAmount: z.coerce.number().min(10000, 'Minimum loan amount is ₹10,000'),
  loanTerm: z.coerce.number().min(12, 'Minimum 12 months').max(480, 'Maximum 480 months'),
  loanPurpose: z.enum(['education', 'home', 'business', 'personal', 'vehicle']),

  // Asset & Collateral
  propertyOwnership: z.enum(['yes', 'no']),
  propertyValue: z.coerce.number().min(0, 'Cannot be negative'),
  vehicleOwnership: z.enum(['yes', 'no']),
  vehicleValue: z.coerce.number().min(0, 'Cannot be negative'),
  propertyArea: z.enum(['urban', 'semiurban', 'rural']),

  // Bank & Account Details
  accountType: z.enum(['savings', 'current']),
  accountVintage: z.coerce.number().min(0, 'Cannot be negative').max(50, 'Maximum 50 years'),
  avgMonthlyBalance: z.coerce.number().min(0, 'Cannot be negative'),
  creditHistory: z.enum(['good', 'bad']),

  // Document Upload (optional)
  documentUploaded: z.boolean().optional(),

  // Terms
  termsAccepted: z.literal(true, { errorMap: () => ({ message: 'You must accept the terms and conditions' }) }),
});

interface LoanApplicationFormProps {
  onSubmit: (data: LoanApplication) => void;
}

export function LoanApplicationForm({ onSubmit }: LoanApplicationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      // Personal Information
      gender: 'male',
      married: 'no',
      dependents: '0',
      education: 'graduate',

      // Financial Information
      selfEmployed: 'no',
      applicantIncome: 50000,
      coapplicantIncome: 0,
      age: 30,
      employmentYears: 5,
      existingLoans: 0,

      // Loan Details
      loanAmount: 150000,
      loanTerm: 360,
      loanPurpose: 'home',

      // Asset & Collateral
      propertyOwnership: 'no',
      propertyValue: 0,
      vehicleOwnership: 'no',
      vehicleValue: 0,
      propertyArea: 'urban',

      // Bank & Account Details
      accountType: 'savings',
      accountVintage: 3,
      avgMonthlyBalance: 25000,
      creditHistory: 'good',

      // Document Upload
      documentUploaded: false,

      // Terms
      termsAccepted: false as unknown as true,
    },
  });

  const handleSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 1500));
    onSubmit(values as LoanApplication);
    setIsSubmitting(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
        <PersonalInfoSection form={form} />
        <FinancialInfoSection form={form} />
        <LoanDetailsSection form={form} />
        <AssetCollateralSection form={form} />
        <BankAccountSection form={form} />
        <DocumentUploadSection form={form} />
        <TermsSection form={form} />

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing Application...
            </>
          ) : (
            'Predict Loan Status'
          )}
        </Button>
      </form>
    </Form>
  );
}
