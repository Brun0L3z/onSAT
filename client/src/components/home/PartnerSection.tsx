import { motion } from "framer-motion";
import { useInViewAnimation } from "@/lib/animations";

const mediaLogos = [
  {
    name: "CNN",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/CNN.svg/1200px-CNN.svg.png"
  },
  {
    name: "BBC",
    logo: "https://www.pngmart.com/files/23/Bbc-Logo-PNG-Clipart.png"
  },
  {
    name: "DW",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Deutsche_Welle_symbol_2012.svg/1200px-Deutsche_Welle_symbol_2012.svg.png"
  },
  {
    name: "Africa News",
    logo: "https://cmflix.net/uploads/tv_image/africanews-en-wryfd5viphwb.png"
  },
  {
    name: "Business Insider",
    logo: "https://www.businessinsider.com/public/assets/logos/og-image-logo-social.png"
  },
  {
    name: "CRTV",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/LOGO_CRTV.tif/lossy-page1-1200px-LOGO_CRTV.tif.jpg"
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
