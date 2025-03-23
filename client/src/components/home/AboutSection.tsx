import { stats } from "@/lib/constants";
import { useInViewAnimation } from "@/lib/animations";
import { motion } from "framer-motion";

const AboutSection = () => {
  useInViewAnimation('.about-item');

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2 about-item opacity-0">
            <motion.img
              src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
              alt="About onSAT"
              className="rounded-xl shadow-lg w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 about-item opacity-0">About onSAT</h2>
            <p className="text-lg text-gray-600 mb-6 about-item opacity-0">
              onSAT is a leading provider of advanced fleet management and telematics solutions, 
              serving businesses worldwide with cutting-edge technology that transforms vehicle operations.
            </p>
            <p className="text-lg text-gray-600 mb-6 about-item opacity-0">
              Founded in 2015, we've consistently pioneered innovations in satellite communications 
              and AI-driven analytics to deliver unparalleled visibility, security, and efficiency 
              for fleet operations of all sizes.
            </p>
            <p className="text-lg text-gray-600 mb-8 about-item opacity-0">
              Our mission is to empower businesses with intelligent transportation solutions that 
              enhance safety, reduce costs, and drive sustainable operations.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center about-item opacity-0">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <p className="text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
