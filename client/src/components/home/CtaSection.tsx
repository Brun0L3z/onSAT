import { GlassButton } from "@/components/ui/glass-button";
import { useInViewAnimation } from "@/lib/animations";

const CtaSection = () => {
  useInViewAnimation('.cta-item');

  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 cta-item opacity-0">
          Ready to Transform Your Fleet Management?
        </h2>
        <p className="text-xl mb-8 max-w-3xl mx-auto cta-item opacity-0">
          Join thousands of businesses worldwide who trust onSAT for secure, efficient, and intelligent fleet operations.
        </p>
        <div className="flex flex-wrap justify-center gap-4 cta-item opacity-0">
          <a href="#contact">
            <GlassButton variant="secondary" size="lg">
              Get Started
            </GlassButton>
          </a>
          <a href="#solutions">
            <GlassButton variant="ghost" size="lg">
              Explore Solutions
            </GlassButton>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
