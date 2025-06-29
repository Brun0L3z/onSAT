import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { contactInfo, globalOffices } from "@/lib/constants";
import { GlassButton } from "@/components/ui/glass-button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  MapPin, 
  Phone, 
  Mail,
  FileText,
  Download
} from "lucide-react";
import { useInViewAnimation } from "@/lib/animations";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  company: z.string().optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormValues = z.infer<typeof formSchema>;

const ContactPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  useInViewAnimation('.contact-item');

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/contact", data);
      toast({
        title: "Message sent!",
        description: "We'll get back to you as soon as possible.",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Something went wrong.",
        description: "Your message couldn't be sent. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'map-pin':
        return <MapPin className="h-5 w-5" />;
      case 'phone':
        return <Phone className="h-5 w-5" />;
      case 'mail':
        return <Mail className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <div className="relative">
      {/* Blue Header Background that extends under the navbar */}
      <div className="absolute top-0 left-0 w-full h-72 bg-gradient-to-r from-blue-800 to-blue-600 z-0"></div>
      
      <main className="pt-28 pb-20 bg-gray-50 relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white contact-item">Contact Us</h1>
            <p className="text-lg text-blue-100 contact-item">
              Reach out to our team for more information about our fleet management solutions
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            <div className="w-full lg:w-1/2 bg-white rounded-xl shadow-lg p-8 contact-item">
              <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="your@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company</FormLabel>
                        <FormControl>
                          <Input placeholder="Your company" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us about your fleet management needs"
                            className="min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <GlassButton
                    variant="default"
                    size="lg"
                    className="w-full bg-[#0d0afa33] text-[#0a0000]"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </GlassButton>
                </form>
              </Form>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="bg-white rounded-xl shadow-lg p-8 mb-8 contact-item">
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start">
                      <div className="bg-primary bg-opacity-10 p-3 rounded-full mr-4">
                        {getIcon(info.icon)}
                      </div>
                      <div>
                        <h4 className="font-bold">{info.title}</h4>
                        <p className="text-gray-600 whitespace-pre-line">{info.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 contact-item mb-8">
                <h2 className="text-2xl font-bold mb-6">Global Offices</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {globalOffices.map((office, index) => (
                    <div key={index}>
                      <h4 className="font-bold text-primary">{office.region}</h4>
                      <ul className="mt-2">
                        {office.locations.map((location, idx) => (
                          <li key={idx} className="flex items-start mt-2">
                            <MapPin className="h-4 w-4 text-blue-500 mr-2 flex-shrink-0 mt-1" />
                            <span>{location}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-8 contact-item">
                <h2 className="text-2xl font-bold mb-6">Download Brochures</h2>
                <p className="mb-4">Learn more about onSAT with our detailed brochures.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <GlassButton 
                    variant="outline" 
                    size="lg" 
                    className="flex-1 w-full flex items-center justify-center gap-2 bg-black text-white hover:bg-gray-800"
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = '/brochures/onSAT-Company-Profile.pdf';
                      link.download = 'onSAT-Company-Profile.pdf';
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                  >
                    <FileText className="h-5 w-5" /> Company Profile
                  </GlassButton>
                  <a 
                    href="/brochures/onSAT-Solutions-Brochure.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <GlassButton variant="outline" size="lg" className="w-full flex items-center justify-center gap-2 bg-black text-white hover:bg-gray-800">
                      <Download className="h-5 w-5" /> Solutions Guide
                    </GlassButton>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;