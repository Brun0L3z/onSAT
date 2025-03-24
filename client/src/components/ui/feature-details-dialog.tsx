import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export interface FeatureDetails {
  title: string;
  description: string;
  fullDescription?: string;
  benefits?: string[];
  useCases?: { industry: string; description: string }[];
  image?: string;
  icon?: string;
}

interface FeatureDetailsDialogProps {
  feature: FeatureDetails;
  trigger?: React.ReactNode;
}

export function FeatureDetailsDialog({ feature, trigger }: FeatureDetailsDialogProps) {
  const { 
    title, 
    description, 
    fullDescription, 
    benefits, 
    useCases, 
    image, 
    icon 
  } = feature;

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger || <Button variant="outline">Learn More</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            {icon && (
              <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <svg className="h-5 w-5 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
              </div>
            )}
            <DialogTitle className="text-2xl">{title}</DialogTitle>
          </div>
          <DialogDescription className="text-base">{description}</DialogDescription>
        </DialogHeader>
        
        {image && (
          <div className="rounded-lg overflow-hidden h-60 mb-6">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {fullDescription && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Overview</h3>
            <p className="text-gray-700">{fullDescription}</p>
          </div>
        )}
        
        {benefits && benefits.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Key Benefits</h3>
            <ul className="space-y-2">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <svg className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {useCases && useCases.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-3">Industry Use Cases</h3>
            <div className="space-y-4">
              {useCases.map((useCase, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-primary mb-2">{useCase.industry}</h4>
                  <p className="text-gray-700">{useCase.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}