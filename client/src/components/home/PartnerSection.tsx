import { motion } from "framer-motion";
import { useInViewAnimation } from "@/lib/animations";

const partnerLogos = Array(6).fill(null);

const PartnerSection = () => {
  useInViewAnimation('.partner-logo');
  
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.p 
          className="text-center text-gray-500 mb-8 partner-logo"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Trusted by leading companies worldwide
        </motion.p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {partnerLogos.map((_, index) => (
            <motion.div
              key={index}
              className="partner-logo opacity-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <svg 
                className="h-8 w-28 opacity-60 hover:opacity-100 transition-opacity" 
                viewBox="0 0 120 40" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="120" height="40" rx="4" fill="#f1f5f9" />
                <text 
                  x="60" 
                  y="24" 
                  fontFamily="Arial" 
                  fontSize="12" 
                  fill="#64748b" 
                  textAnchor="middle"
                >
                  PARTNER
                </text>
              </svg>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;
