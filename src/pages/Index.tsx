import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  BarChart3, 
  CheckCircle,
  Building2,
  Users,
  Clock
} from 'lucide-react';

const Index = () => {
  const features = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Instant Predictions',
      description: 'Get loan approval predictions in seconds using our advanced ML algorithm',
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Secure & Private',
      description: 'Your data is processed securely and never stored or shared',
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: 'Detailed Analysis',
      description: 'Understand which factors influence your loan eligibility',
    },
  ];

  const stats = [
    { icon: <Building2 className="h-8 w-8" />, value: '500+', label: 'Banks Covered' },
    { icon: <Users className="h-8 w-8" />, value: '1M+', label: 'Predictions Made' },
    { icon: <CheckCircle className="h-8 w-8" />, value: '94%', label: 'Accuracy Rate' },
    { icon: <Clock className="h-8 w-8" />, value: '<30s', label: 'Average Time' },
  ];

  const steps = [
    { step: 1, title: 'Enter Details', description: 'Fill in your personal and financial information' },
    { step: 2, title: 'AI Analysis', description: 'Our ML model analyzes your eligibility factors' },
    { step: 3, title: 'Get Results', description: 'Receive instant prediction with detailed breakdown' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-primary/5 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <div className="mb-4 inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <Zap className="mr-2 h-4 w-4" />
              Powered by Machine Learning
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Loan Status
              <span className="block text-primary">Prediction System</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Know your loan eligibility before you apply. Our advanced Random Forest algorithm 
              analyzes your profile and predicts approval chances with high accuracy.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="group text-lg">
                <Link to="/predict">
                  Check Eligibility
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg">
                <a href="#how-it-works">Learn How It Works</a>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute -top-40 right-0 -z-10 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-40 left-0 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      </section>

      {/* Stats Section */}
      <section className="border-y bg-muted/30 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">Why Use Our Prediction System?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Make informed decisions about your loan application with our intelligent analysis
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 transition-all hover:border-primary/50 hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-muted/30 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">How It Works</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Get your loan prediction in three simple steps
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
                {item.step < 3 && (
                  <div className="absolute right-0 top-7 hidden h-0.5 w-full bg-gradient-to-r from-primary/50 to-transparent md:block md:w-1/2" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="group text-lg">
              <Link to="/predict">
                Start Now
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 Loan Status Prediction System. This is a demo application for educational purposes.
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Predictions are simulated and should not be used for actual financial decisions.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
