import { UseFormReturn } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Home, Car } from 'lucide-react';

interface AssetCollateralSectionProps {
  form: UseFormReturn<any>;
}

export function AssetCollateralSection({ form }: AssetCollateralSectionProps) {
  const propertyOwnership = form.watch('propertyOwnership');
  const vehicleOwnership = form.watch('vehicleOwnership');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Home className="h-5 w-5 text-primary" />
          Asset & Collateral Information
        </CardTitle>
        <CardDescription>Security details for the bank</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 sm:grid-cols-2">
        <FormField
          control={form.control}
          name="propertyOwnership"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Property Ownership</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="property-yes" />
                    <Label htmlFor="property-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="property-no" />
                    <Label htmlFor="property-no">No</Label>
                  </div>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="propertyValue"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Property Value (₹ in lakhs)</FormLabel>
              <FormControl>
                <Input 
                  type="number" 
                  placeholder="50" 
                  disabled={propertyOwnership === 'no'}
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="vehicleOwnership"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                <Car className="h-4 w-4" />
                Vehicle Ownership
              </FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="vehicle-yes" />
                    <Label htmlFor="vehicle-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="vehicle-no" />
                    <Label htmlFor="vehicle-no">No</Label>
                  </div>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="vehicleValue"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Vehicle Value (₹ in lakhs)</FormLabel>
              <FormControl>
                <Input 
                  type="number" 
                  placeholder="5" 
                  disabled={vehicleOwnership === 'no'}
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="propertyArea"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>Property Area Type</FormLabel>
              <div className="flex gap-4">
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="urban" id="area-urban" />
                    <Label htmlFor="area-urban">Urban</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="semiurban" id="area-semiurban" />
                    <Label htmlFor="area-semiurban">Semi-Urban</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="rural" id="area-rural" />
                    <Label htmlFor="area-rural">Rural</Label>
                  </div>
                </RadioGroup>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
