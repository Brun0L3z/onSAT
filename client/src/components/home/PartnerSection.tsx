import { motion } from "framer-motion";
import { useInViewAnimation } from "@/lib/animations";

const mediaLogos = [
  {
    name: "CNN",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/CNN.svg/1200px-CNN.svg.png"
  },
  {
    name: "BBC",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BBC_News_Collection_logo.png/800px-BBC_News_Collection_logo.png"
  },
  {
    name: "DW",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Deutsche_Welle_symbol_2012.svg/1200px-Deutsche_Welle_symbol_2012.svg.png"
  },
  {
    name: "Africa News",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Logo_Africanews.svg"
  },
  {
    name: "Business Insider",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Business_Insider_logo.svg/1200px-Business_Insider_logo.svg.png"
  },
  {
    name: "CRTV",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b3/Logo_of_Cameroon_radio_television_%28CRTV%29.svg/800px-Logo_of_Cameroon_radio_television_%28CRTV%29.svg.png"
  }
];

const PartnerSection = () => {
  useInViewAnimation('.media-logo');
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          className="text-center text-2xl font-semibold text-gray-800 mb-10 media-logo"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          As Seen On The Media
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {mediaLogos.map((media, index) => (
            <motion.div
              key={index}
              className="media-logo opacity-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="h-16 w-full flex items-center justify-center px-4">
                <img 
                  src={media.logo} 
                  alt={`${media.name} logo`} 
                  className="max-h-full max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;
