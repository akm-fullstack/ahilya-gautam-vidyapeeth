"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    content:
      "अहिल्या गौतम विद्या पीठ में मेरे बच्चों का अनुभव बेहद शानदार रहा। यहाँ के शिक्षक न केवल पढ़ाई में मदद करते हैं बल्कि बच्चों के व्यक्तित्व विकास पर भी ध्यान देते हैं। मैं बहुत खुश हूँ कि मेरे बच्चे इस स्कूल का हिस्सा हैं।",
    author: "Ajay Mishra",
    role: "Parent",
    avatar: "/images/images2.0/sample-photo.webp",
  },
  {
    id: 2,
    content:
      "Ahilya Gautam Vidyapeeth has been a wonderful place for my child. The teachers are highly supportive and focus not just on academics but also on overall personality development. We are truly grateful to be part of this community.",
    author: "Mahesh Thakur",
    role: "Parent",
    avatar: "/images/images2.0/sample-photo.webp",
  },
  {
    id: 3,
    content:
      "हमर बेटा अहिल्या गौतम विद्या पीठ में पढ़ रहल अछि त’ हम बहुत संतुष्ट छी। गुरुजी सब पढ़ाई संग-संग बच्चा के संस्कार आ चरित्र विकास परो ध्यान दैत छथि। हमरा बहुत नीक लागल जे हमर बच्चा एहि स्कूल में अछि।",
    author: "Ramesh Mandal",
    role: "Parent",
    avatar: "/images/images2.0/sample-photo.webp",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            What Our Community Says
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from our parents, students, and alumni about their experiences
            at Ahilya Gautam Vidyapeeth.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative h-80">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-lg p-8 shadow-lg text-center"
              >
                <div className="mb-6">
                  <svg
                    className="w-10 h-10 text-blue-400 mx-auto mb-2"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-gray-700 text-lg mb-6">
                    {testimonials[current].content}
                  </p>
                </div>
                <div className="flex items-center justify-center">
                  <div className="mr-4">
                    <Image
                      src={testimonials[current].avatar}
                      alt={testimonials[current].author}
                      width={100}
                      height={60}
                      className="rounded-full object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-800">
                      {testimonials[current].author}
                    </h4>
                    <p className="text-gray-600">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center mt-6 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full ${
                  current === index ? "bg-blue-600" : "bg-gray-300"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;