import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  // Contact Information
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  company: z.string().min(2, 'Company name is required'),
  jobTitle: z.string().min(2, 'Job title is required'),
  
  // Fleet Information
  fleetSize: z.string().min(1, 'Please select your fleet size'),
  vehicleTypes: z.array(z.string()).min(1, 'Please select at least one vehicle type'),
  industry: z.string().min(1, 'Please select your industry'),
  currentSolution: z.string().optional(),
  
  // Geographic Information
  country: z.string().min(1, 'Please select your country'),
  operatingRegions: z.array(z.string()).min(1, 'Please select at least one operating region'),
  
  // Use Case and Requirements
  primaryChallenges: z.array(z.string()).min(1, 'Please select at least one challenge'),
  specificRequirements: z.string().optional(),
  timeframe: z.string().min(1, 'Please select your implementation timeframe'),
  budget: z.string().min(1, 'Please select your budget range'),
  
  // Demo Preferences
  demoType: z.string().min(1, 'Please select your preferred demo type'),
  preferredDate: z.string().min(1, 'Please select your preferred timeframe'),
  specificFeatures: z.string().optional(),
  
  // Additional Information
  additionalInfo: z.string().optional(),
  marketingConsent: z.boolean().default(false)
});

type FormValues = z.infer<typeof formSchema>;

interface DemoRequestFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const vehicleTypeOptions = [
  'Light Commercial Vehicles',
  'Heavy Trucks',
  'Buses',
  'Construction Equipment',
  'Mining Vehicles',
  'Emergency Vehicles',
  'Delivery Vans',
  'Passenger Cars',
  'Motorcycles/Scooters',
  'Marine Vessels',
  'Aviation Assets'
];

const industryOptions = [
  'Logistics & Transportation',
  'Construction',
  'Mining',
  'Emergency Services',
  'Healthcare',
  'Manufacturing',
  'Public Transportation',
  'Waste Management',
  'Utilities',
  'Agriculture',
  'Oil & Gas',
  'Security Services',
  'Government',
  'Other'
];

const operatingRegionOptions = [
  'North America',
  'South America',
  'Europe',
  'Africa',
  'Middle East',
  'Asia Pacific',
  'Australia/Oceania'
];

const challengeOptions = [
  'Poor visibility in remote areas',
  'High fuel costs',
  'Vehicle theft/security concerns',
  'Maintenance scheduling',
  'Driver safety monitoring',
  'Route optimization',
  'Compliance reporting',
  'Asset utilization',
  'Real-time communication',
  'Integration with existing systems'
];

const countryOptions = [
  'United States', 'Canada', 'Mexico', 'Brazil', 'Argentina', 'Chile',
  'United Kingdom', 'Germany', 'France', 'Spain', 'Italy', 'Netherlands',
  'South Africa', 'Nigeria', 'Kenya', 'Ghana', 'Cameroon', 'Egypt',
  'Saudi Arabia', 'UAE', 'Qatar', 'Kuwait', 'Israel', 'Turkey',
  'China', 'Japan', 'India', 'Australia', 'Singapore', 'Thailand',
  'Other'
];

export function DemoRequestForm({ open, onOpenChange }: DemoRequestFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      jobTitle: '',
      fleetSize: '',
      vehicleTypes: [],
      industry: '',
      currentSolution: '',
      country: '',
      operatingRegions: [],
      primaryChallenges: [],
      specificRequirements: '',
      timeframe: '',
      budget: '',
      demoType: '',
      preferredDate: '',
      specificFeatures: '',
      additionalInfo: '',
      marketingConsent: false
    }
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/demo-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to submit demo request');
      }

      toast({
        title: "Demo Request Submitted!",
        description: "Thank you for your interest. We'll contact you within 24 hours to schedule your personalized demo.",
      });

      form.reset();
      onOpenChange(false);
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your demo request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVehicleTypeChange = (type: string, checked: boolean) => {
    const currentTypes = form.getValues('vehicleTypes');
    if (checked) {
      form.setValue('vehicleTypes', [...currentTypes, type]);
    } else {
      form.setValue('vehicleTypes', currentTypes.filter(t => t !== type));
    }
  };

  const handleOperatingRegionChange = (region: string, checked: boolean) => {
    const currentRegions = form.getValues('operatingRegions');
    if (checked) {
      form.setValue('operatingRegions', [...currentRegions, region]);
    } else {
      form.setValue('operatingRegions', currentRegions.filter(r => r !== region));
    }
  };

  const handleChallengeChange = (challenge: string, checked: boolean) => {
    const currentChallenges = form.getValues('primaryChallenges');
    if (checked) {
      form.setValue('primaryChallenges', [...currentChallenges, challenge]);
    } else {
      form.setValue('primaryChallenges', currentChallenges.filter(c => c !== challenge));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary">Request a Personalized Demo</DialogTitle>
          <DialogDescription>
            Tell us about your fleet management needs and we'll customize a demo to show you exactly how onSAT can help your organization.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b pb-2">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  {...form.register('firstName')}
                  placeholder="John"
                />
                {form.formState.errors.firstName && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.firstName.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  {...form.register('lastName')}
                  placeholder="Doe"
                />
                {form.formState.errors.lastName && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.lastName.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  {...form.register('email')}
                  placeholder="john.doe@company.com"
                />
                {form.formState.errors.email && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.email.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  {...form.register('phone')}
                  placeholder="+1 (555) 123-4567"
                />
                {form.formState.errors.phone && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.phone.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="company">Company *</Label>
                <Input
                  id="company"
                  {...form.register('company')}
                  placeholder="Your Company Name"
                />
                {form.formState.errors.company && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.company.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="jobTitle">Job Title *</Label>
                <Input
                  id="jobTitle"
                  {...form.register('jobTitle')}
                  placeholder="Fleet Manager"
                />
                {form.formState.errors.jobTitle && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.jobTitle.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Fleet Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b pb-2">Fleet Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fleetSize">Fleet Size *</Label>
                <Select onValueChange={(value) => form.setValue('fleetSize', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select fleet size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-10">1-10 vehicles</SelectItem>
                    <SelectItem value="11-50">11-50 vehicles</SelectItem>
                    <SelectItem value="51-100">51-100 vehicles</SelectItem>
                    <SelectItem value="101-500">101-500 vehicles</SelectItem>
                    <SelectItem value="501-1000">501-1000 vehicles</SelectItem>
                    <SelectItem value="1000+">1000+ vehicles</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.fleetSize && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.fleetSize.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="industry">Industry *</Label>
                <Select onValueChange={(value) => form.setValue('industry', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industryOptions.map((industry) => (
                      <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.industry && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.industry.message}</p>
                )}
              </div>
            </div>
            
            <div>
              <Label>Vehicle Types * (Select all that apply)</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                {vehicleTypeOptions.map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={`vehicle-${type}`}
                      onCheckedChange={(checked) => handleVehicleTypeChange(type, checked as boolean)}
                    />
                    <Label htmlFor={`vehicle-${type}`} className="text-sm">{type}</Label>
                  </div>
                ))}
              </div>
              {form.formState.errors.vehicleTypes && (
                <p className="text-sm text-red-600 mt-1">{form.formState.errors.vehicleTypes.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="currentSolution">Current Fleet Management Solution (if any)</Label>
              <Input
                id="currentSolution"
                {...form.register('currentSolution')}
                placeholder="e.g., Verizon Connect, Samsara, or none"
              />
            </div>
          </div>

          {/* Geographic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b pb-2">Geographic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="country">Primary Country *</Label>
                <Select onValueChange={(value) => form.setValue('country', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countryOptions.map((country) => (
                      <SelectItem key={country} value={country}>{country}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.country && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.country.message}</p>
                )}
              </div>
            </div>
            
            <div>
              <Label>Operating Regions * (Select all that apply)</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                {operatingRegionOptions.map((region) => (
                  <div key={region} className="flex items-center space-x-2">
                    <Checkbox
                      id={`region-${region}`}
                      onCheckedChange={(checked) => handleOperatingRegionChange(region, checked as boolean)}
                    />
                    <Label htmlFor={`region-${region}`} className="text-sm">{region}</Label>
                  </div>
                ))}
              </div>
              {form.formState.errors.operatingRegions && (
                <p className="text-sm text-red-600 mt-1">{form.formState.errors.operatingRegions.message}</p>
              )}
            </div>
          </div>

          {/* Use Case and Requirements */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b pb-2">Use Case & Requirements</h3>
            
            <div>
              <Label>Primary Challenges * (Select all that apply)</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                {challengeOptions.map((challenge) => (
                  <div key={challenge} className="flex items-center space-x-2">
                    <Checkbox
                      id={`challenge-${challenge}`}
                      onCheckedChange={(checked) => handleChallengeChange(challenge, checked as boolean)}
                    />
                    <Label htmlFor={`challenge-${challenge}`} className="text-sm">{challenge}</Label>
                  </div>
                ))}
              </div>
              {form.formState.errors.primaryChallenges && (
                <p className="text-sm text-red-600 mt-1">{form.formState.errors.primaryChallenges.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="timeframe">Implementation Timeframe *</Label>
                <Select onValueChange={(value) => form.setValue('timeframe', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select timeframe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="immediate">Immediate (within 1 month)</SelectItem>
                    <SelectItem value="short">Short-term (1-3 months)</SelectItem>
                    <SelectItem value="medium">Medium-term (3-6 months)</SelectItem>
                    <SelectItem value="long">Long-term (6+ months)</SelectItem>
                    <SelectItem value="exploring">Just exploring options</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.timeframe && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.timeframe.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="budget">Budget Range *</Label>
                <Select onValueChange={(value) => form.setValue('budget', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-10k">Under $10,000</SelectItem>
                    <SelectItem value="10k-50k">$10,000 - $50,000</SelectItem>
                    <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                    <SelectItem value="100k-500k">$100,000 - $500,000</SelectItem>
                    <SelectItem value="500k+">$500,000+</SelectItem>
                    <SelectItem value="not-sure">Not sure yet</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.budget && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.budget.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="specificRequirements">Specific Requirements or Integration Needs</Label>
              <Textarea
                id="specificRequirements"
                {...form.register('specificRequirements')}
                placeholder="Describe any specific features, integrations, or compliance requirements..."
                rows={3}
              />
            </div>
          </div>

          {/* Demo Preferences */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b pb-2">Demo Preferences</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="demoType">Preferred Demo Type *</Label>
                <Select onValueChange={(value) => form.setValue('demoType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select demo type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="virtual">Virtual Demo (Online)</SelectItem>
                    <SelectItem value="onsite">On-site Demo</SelectItem>
                    <SelectItem value="pilot">Pilot Program</SelectItem>
                    <SelectItem value="flexible">Flexible - You decide</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.demoType && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.demoType.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="preferredDate">Preferred Timeframe *</Label>
                <Select onValueChange={(value) => form.setValue('preferredDate', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select timeframe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="this-week">This week</SelectItem>
                    <SelectItem value="next-week">Next week</SelectItem>
                    <SelectItem value="within-month">Within this month</SelectItem>
                    <SelectItem value="flexible">I'm flexible</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.preferredDate && (
                  <p className="text-sm text-red-600 mt-1">{form.formState.errors.preferredDate.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="specificFeatures">Specific Features to Focus On</Label>
              <Textarea
                id="specificFeatures"
                {...form.register('specificFeatures')}
                placeholder="Are there specific features or use cases you'd like us to focus on during the demo?"
                rows={2}
              />
            </div>
          </div>

          {/* Additional Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b pb-2">Additional Information</h3>
            <div>
              <Label htmlFor="additionalInfo">Additional Comments or Questions</Label>
              <Textarea
                id="additionalInfo"
                {...form.register('additionalInfo')}
                placeholder="Anything else you'd like us to know?"
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="marketingConsent"
                onCheckedChange={(checked) => form.setValue('marketingConsent', checked as boolean)}
              />
              <Label htmlFor="marketingConsent" className="text-sm">
                I would like to receive updates about onSAT products and services
              </Label>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4 border-t">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Request Demo'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}