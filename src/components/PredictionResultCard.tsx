import { CheckCircle2, XCircle, TrendingUp, TrendingDown, Minus, Lightbulb, RotateCcw, Home } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { PredictionResult } from '@/types/loan';
import { cn } from '@/lib/utils';

interface PredictionResultCardProps {
  result: PredictionResult;
  onReset: () => void;
  onHome: () => void;
}

export function PredictionResultCard({ result, onReset, onHome }: PredictionResultCardProps) {
  const impactIcon = {
    positive: <TrendingUp className="h-4 w-4 text-green-600" />,
    negative: <TrendingDown className="h-4 w-4 text-red-600" />,
    neutral: <Minus className="h-4 w-4 text-muted-foreground" />,
  };

  const impactColor = {
    positive: 'border-l-green-500 bg-green-50 dark:bg-green-950/20',
    negative: 'border-l-red-500 bg-red-50 dark:bg-red-950/20',
    neutral: 'border-l-muted bg-muted/30',
  };

  return (
    <div className="space-y-6">
      {/* Main Result Card */}
      <Card className={cn(
        'overflow-hidden border-2',
        result.approved ? 'border-green-500' : 'border-red-500'
      )}>
        <div className={cn(
          'p-6 text-center',
          result.approved 
            ? 'bg-gradient-to-br from-green-500 to-green-600' 
            : 'bg-gradient-to-br from-red-500 to-red-600'
        )}>
          {result.approved ? (
            <CheckCircle2 className="mx-auto h-16 w-16 text-white" />
          ) : (
            <XCircle className="mx-auto h-16 w-16 text-white" />
          )}
          <h2 className="mt-4 text-3xl font-bold text-white">
            {result.approved ? 'Loan Approved!' : 'Loan Not Approved'}
          </h2>
          <p className="mt-2 text-white/90">
            {result.approved
              ? 'Congratulations! Your loan application meets our criteria.'
              : 'Unfortunately, your application does not meet our current criteria.'}
          </p>
        </div>
        <CardContent className="p-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Confidence Score</p>
            <div className="mt-2 flex items-center justify-center gap-4">
              <Progress 
                value={result.confidence} 
                className={cn(
                  'h-3 w-48',
                  result.approved ? '[&>div]:bg-green-500' : '[&>div]:bg-red-500'
                )}
              />
              <span className="text-2xl font-bold">{result.confidence}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Factors Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Decision Factors</CardTitle>
          <CardDescription>
            Here's how each factor influenced the prediction
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {result.factors.map((factor, index) => (
            <div
              key={index}
              className={cn(
                'rounded-lg border-l-4 p-4 transition-all hover:shadow-sm',
                impactColor[factor.impact]
              )}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {impactIcon[factor.impact]}
                  <span className="font-medium">{factor.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  Weight: {factor.weight}%
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {factor.description}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Suggestions (only if rejected) */}
      {!result.approved && result.suggestions.length > 0 && (
        <Card className="border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <Lightbulb className="h-5 w-5" />
              Suggestions to Improve
            </CardTitle>
            <CardDescription>
              Consider these tips before your next application
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {result.suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" />
                  <span className="text-sm">{suggestion}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button onClick={onReset} variant="outline" className="flex-1">
          <RotateCcw className="mr-2 h-4 w-4" />
          Try Another Application
        </Button>
        <Button onClick={onHome} className="flex-1">
          <Home className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
      </div>
    </div>
  );
}
