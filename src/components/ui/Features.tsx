"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

const features = [
  {
    icon: "/images/academic-icon.png",
    title: "Academic Excellence",
    description: "Our rigorous curriculum challenges students to reach their full potential with personalized learning approaches.",
  },
  {
    icon: "/images/sports-icon.png",
    title: "Sports & Athletics",
    description: "State-of-the-art facilities for various sports to develop teamwork, discipline, and physical fitness.",
  },
  {
    icon: "/images/arts-icon.png",
    title: "Arts & Culture",
    description: "Diverse programs in visual arts, music, dance, and drama to nurture creativity and self-expression.",
  },
  {
    icon: "/images/tech-icon.png",
    title: "Technology Integration",
    description: "Modern technology integrated into learning to prepare students for the digital future.",
  },
];

const Features = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose Excellence Academy</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide a comprehensive educational experience that nurtures academic excellence, character development, and lifelong learning.
          </p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    width={32}
                    height={32}
                  />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;