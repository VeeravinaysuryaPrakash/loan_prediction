import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LoanApplicationForm } from '@/components/LoanApplicationForm';
import { PredictionResultCard } from '@/components/PredictionResultCard';
import { predictLoanStatus } from '@/lib/loanPrediction';
import { LoanApplication, PredictionResult } from '@/types/loan';

const Predict = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handleSubmit = (data: LoanApplication) => {
    const prediction = predictLoanStatus(data);
    setResult(prediction);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Button asChild variant="ghost" size="sm">
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <h1 className="text-lg font-semibold text-foreground">Loan Prediction</h1>
          <div className="w-24" /> {/* Spacer for centering */}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {result ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <PredictionResultCard 
              result={result} 
              onReset={handleReset}
              onHome={handleHome}
            />
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-foreground">
                Check Your Loan Eligibility
              </h2>
              <p className="mt-2 text-muted-foreground">
                Fill in your details below and get instant prediction results
              </p>
            </div>
            <LoanApplicationForm onSubmit={handleSubmit} />
          </div>
        )}
      </main>
    </div>
  );
};

export default Predict;
