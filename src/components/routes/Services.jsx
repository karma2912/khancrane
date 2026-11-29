import Img from "../layout/Img";
import { crane2 as craneServiceHero, crane4 as containerLoading, crane6 as materialUnloading, khanCrane1 as heavyEquipment, crane1 as industrialCrane } from "../../assets/images";
import { Link } from "react-router-dom";
import { PhoneLink } from "../layout/ContactLinks";
import { PHONES } from "../../config/business";
import { motion } from "framer-motion";
import { usePageMeta } from "../../hooks/usePageMeta";
const services = [
  {
    title: "Container Loading/Unloading",
    image: containerLoading,
    description: "Professional container handling services with precision crane operations. We ensure safe and efficient loading/unloading of shipping containers at ports, warehouses, and construction sites.",
    features: [
      "20-40ft container handling",
      "Precision placement",
      "24/7 availability",
      "Damage-free operations"
    ]
  },
  {
    title: "Material Handling",
    image: materialUnloading,
    description: "Specialized in bulk material unloading for construction and industrial applications. Our cranes can handle steel beams, concrete panels, piping, and other construction materials with care.",
    features: [
      "Up to 14-tonne capacity",
      "Fragile material expertise",
      "On-site coordination",
      "Custom rigging solutions"
    ]
  },
  {
    title: "Heavy Equipment Installation",
    image: heavyEquipment,
    description: "Expert installation and positioning of heavy machinery for manufacturing plants and industrial facilities. We provide turnkey solutions for equipment placement and alignment.",
    features: [
      "Millimeter precision",
      "Factory equipment expertise",
      "Safety-first approach",
      "Custom lift planning"
    ]
  },
];

const Services = () => {
  usePageMeta({
    title: "Crane Services in Mumbai, Up to 14 Tonnes | SK Crane Services",
    description:
      "Container loading/unloading, material handling and heavy equipment installation with cranes up to 14 tonnes. Certified operators, 24/7 across Mumbai.",
    path: "/services",
  });
  
  return (
    <div className="min-h-screen w-full text-gray-900 bg-gray-50 overflow-x-hidden">
      <div className="relative h-[70vh] flex flex-col justify-center items-center text-center bg-cover bg-center overflow-hidden">
        <Img 
          image={craneServiceHero} 
          sizes="100vw" 
          priority 
          alt="Crane loading services" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#2c3e55] bg-opacity-70"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 px-4 max-w-6xl"
        >
          <h1 className="text-5xl font-bold text-white mb-6">Professional Loading & Unloading Services</h1>
          <p className="text-xl text-blue-100 mt-4 max-w-3xl mx-auto">
            Precision crane services for industrial, construction, and logistics needs. 
            Our certified operators ensure safe and efficient material handling for your projects.
          </p>
          <Link
            to="/contact"
            className="inline-block mt-8 text-[#1b273a] px-8 py-3 rounded-lg bg-amber-500 hover:bg-amber-600 transition-all duration-300 font-semibold shadow-lg"
          >
            Request Service Quote
          </Link>
        </motion.div>
        
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-7xl">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-[#1b273a] mb-4">Our Specialized Services</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive crane solutions tailored to your specific loading and unloading requirements, 
            backed by industry-leading safety standards.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="relative h-64 overflow-hidden">
                <Img 
                  image={service.image} 
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3b4e66] to-transparent"></div>
                <h3 className="absolute bottom-0 left-0 right-0 text-2xl font-bold text-white p-6">
                  {service.title}
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="block text-center w-full bg-amber-500 text-[#1b273a] px-6 py-2 rounded-lg hover:bg-amber-600 transition duration-300 font-semibold">
                  Get a Quote
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>


      <div className="bg-[#1b273a] text-white py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Our Loading/Unloading Process</h2>
            <div className="w-24 h-1 bg-[#1b273a] mx-auto"></div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "Assessment",
                description: "We evaluate your site and requirements to determine the best equipment and approach."
              },
              {
                title: "Planning",
                description: "Our team creates a detailed lift plan with safety protocols and timeline."
              },
              {
                title: "Execution",
                description: "Certified operators perform the loading/unloading with precision."
              },
              {
                title: "Completion",
                description: "We ensure proper placement and conduct a post-operation review."
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="bg-amber-500 p-6 rounded-lg text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-[#1b273a] rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-900">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>


      <div className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-[#1b273a] mb-4">Our Crane Fleet</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Modern, well-maintained equipment for all your material handling needs
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="bg-white rounded-xl shadow-md overflow-hidden"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="md:flex">
                <div className="md:flex-shrink-0 md:w-1/2">
                  <Img 
                    image={industrialCrane} 
                    sizes="(min-width: 768px) 300px, 100vw" 
                    alt="Industrial crane" 
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-8 md:w-1/2">
                  <h3 className="text-2xl font-bold text-[#1b273a] mb-3">Mobile Hydraulic Cranes</h3>
                  <p className="text-gray-600 mb-4">
                    Our mobile hydraulic cranes provide the perfect balance of mobility and lifting power for loading/unloading operations, lifting up to 14 tonnes.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span>Up to 14-tonne capacity</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span>Certified operators</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span>All-terrain capability</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              className="bg-white rounded-xl shadow-md overflow-hidden"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="md:flex flex-row-reverse">
                <div className="md:flex-shrink-0 md:w-1/2">
                  <Img 
                    image={heavyEquipment} 
                    sizes="(min-width: 768px) 300px, 100vw" 
                    alt="Forklift crane" 
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-8 md:w-1/2">
                  <h3 className="text-2xl font-bold text-[#1b273a] mb-3">Specialized Forklifts</h3>
                  <p className="text-gray-600 mb-4">
                    For warehouse and tight space operations, our heavy-duty forklifts handle loads up to 14 tonnes with precision.
                  </p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span>Up to 14-tonne capacity</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span>Reach up to 12m height</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span>Narrow aisle capability</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="relative py-20 bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <Img 
            image={craneServiceHero} 
            sizes="100vw" 
            alt="Crane service background" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-4 max-w-6xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Ready to Streamline Your Loading Operations?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-xl text-yellow-100 max-w-3xl mx-auto mb-8"
          >
            Our team of certified crane operators and rigging specialists are ready to handle your most challenging loading and unloading projects with precision and safety.
          </motion.p>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link to="/contact" className="bg-amber-500 text-[#1b273a] px-8 py-3 rounded-lg hover:bg-amber-600 transition duration-300 font-semibold shadow-lg">
              Get a Free Quote
            </Link>
            <PhoneLink
              placement="services_cta"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-gray-900 transition duration-300 font-semibold"
            >
              Call {PHONES.primary.display}
            </PhoneLink>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Services;