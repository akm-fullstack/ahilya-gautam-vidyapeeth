// import { useState } from "react";
import Image from "next/image";

export const metadata = {
  title: "Photo Gallery - Ahilya Gautam Vidyapeeth",
  description:
    "Browse photos of our campus, students, events, and activities at Ahilya Gautam Vidyapeeth.",
};


const galleryImages = [
  {
    src: "/images/images2.0/computer-lab.webp",
    alt: "Students in computer lab",
    caption: "Computer Lab",
  },
  {
    src: "/images/images2.0/library.webp",
    alt: "School library",
    caption: "Library",
  },
  {
    src: "/images/images2.0/sports-prize.webp",
    alt: "Students receiving sports prize",
    caption: "Sports Award",
  },
  {
    src: "/images/images2.0/students-khokho.webp",
    alt: "Students playing kho-kho",
    caption: "Kho-Kho Game",
  },
  {
    src: "/images/images2.0/project-exhibition.webp",
    alt: "Students at project exhibition",
    caption: "Project Exhibition",
  },
  {
    src: "/images/images2.0/student-game.webp",
    alt: "Student playing outdoor game",
    caption: "Outdoor Game",
  },
  {
    src: "/images/images2.0/student-game2.webp",
    alt: "Students playing on field",
    caption: "Sports Activity",
  },
  {
    src: "/images/images2.0/rangoli.webp",
    alt: "Students creating rangoli art",
    caption: "Rangoli Art",
  },
  {
    src: "/images/studentsWithCertificate.webp",
    alt: "Students holding certificates",
    caption: "Certificate Distribution",
  },
  {
    src: "/images/images2.0/student-with-medal.webp",
    alt: "Student with medal",
    caption: "Medal Winner",
  },
  {
    src: "/images/images2.0/student-with-maulana.webp",
    alt: "Student with Maulana",
    caption: "Special Guest Visit",
  },
  {
    src: "/images/images2.0/teacher-group-photo.webp",
    alt: "Teachers group photo",
    caption: "Faculty Group",
  },
];

export default function GalleryPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center">
        <Image
          src="/images/images2.0/mithilahaat-group-photo.webp"
          alt="Ahilya Gautam Vidyapeeth Photo Gallery"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Photo Gallery
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Explore life at Ahilya Gautam Vidyapeeth through our collection of
            photos
          </p>
        </div>
      </div>

      {/* Gallery Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Capturing Excellence
            </h2>
            <p className="text-gray-600">
              Browse through our collection of photos showcasing campus life,
              academic achievements, sports events, arts performances, and
              special celebrations at Ahilya Gautam Vidyapeeth.
            </p>
          </div>

          {/* Filter Buttons */}
          {/* <div className="flex flex-wrap justify-center gap-3 mb-12">
            <button className="px-5 py-2 bg-blue-600 text-white rounded-full font-medium">
              All Photos
            </button>
            <button className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full font-medium transition-colors">
              Campus
            </button>
            <button className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full font-medium transition-colors">
              Academics
            </button>
            <button className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full font-medium transition-colors">
              Sports
            </button>
            <button className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full font-medium transition-colors">
              Arts
            </button>
            <button className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-full font-medium transition-colors">
              Events
            </button>
          </div> */}

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                  <p className="text-white p-4 font-medium">{image.caption}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {/* <div className="text-center mt-12">
            <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-colors">
              Load More Photos
            </button>
          </div> */}
        </div>
      </section>
    </div>
  );
}