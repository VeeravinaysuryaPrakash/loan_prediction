import { UseFormReturn } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { FileText } from 'lucide-react';

interface TermsSectionProps {
  form: UseFormReturn<any>;
}

export function TermsSection({ form }: TermsSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          Terms & Conditions
        </CardTitle>
        <CardDescription>Please review and accept before submitting</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-md border bg-muted/50 p-4 text-sm text-muted-foreground max-h-40 overflow-y-auto">
          <p className="mb-2 font-medium text-foreground">Loan Application Terms:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>I confirm that all information provided is true and accurate to the best of my knowledge.</li>
            <li>I understand that providing false information may result in rejection of my application.</li>
            <li>I consent to the verification of my credit history and financial information.</li>
            <li>I acknowledge that this is a prediction tool and does not guarantee loan approval.</li>
            <li>I agree to be contacted regarding my loan application via email or phone.</li>
            <li>I understand that my data will be processed in accordance with privacy regulations.</li>
          </ul>
        </div>
        <FormField
          control={form.control}
          name="termsAccepted"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="cursor-pointer">
                  I have read and accept the terms and conditions
                </FormLabel>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
