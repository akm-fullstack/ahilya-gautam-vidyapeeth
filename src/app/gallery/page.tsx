// import { useState } from "react";
import Image from "next/image";

export const metadata = {
  title: "Photo Gallery - Ahilya Gautam Vidyapeeth",
  description:
    "Browse photos of our campus, students, events, and activities at Ahilya Gautam Vidyapeeth.",
};

export default function GalleryPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="relative h-[40vh] flex items-center justify-center">
        <Image
          src="/images/gallery-hero.jpg"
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
          <div className="flex flex-wrap justify-center gap-3 mb-12">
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
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* Row 1 */}
            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-1.jpg"
                alt="Students in science lab"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">
                  Science Lab Experiments
                </p>
              </div>
            </div>

            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-2.jpg"
                alt="School campus"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">
                  Main Campus Building
                </p>
              </div>
            </div>

            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-3.jpg"
                alt="Basketball game"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">
                  Championship Basketball Game
                </p>
              </div>
            </div>

            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-4.jpg"
                alt="Art exhibition"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">
                  Student Art Exhibition
                </p>
              </div>
            </div>

            {/* Row 2 */}
            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-5.jpg"
                alt="Graduation ceremony"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">
                  Graduation Ceremony 2023
                </p>
              </div>
            </div>

            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-6.jpg"
                alt="Music performance"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">Spring Concert</p>
              </div>
            </div>

            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-7.jpg"
                alt="Robotics competition"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">
                  Robotics Competition
                </p>
              </div>
            </div>

            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-8.jpg"
                alt="School library"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">Modern Library</p>
              </div>
            </div>

            {/* Row 3 */}
            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-9.jpg"
                alt="Sports field"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">Athletic Field</p>
              </div>
            </div>

            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-10.jpg"
                alt="School cafeteria"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">Modern Cafeteria</p>
              </div>
            </div>

            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-11.jpg"
                alt="Drama performance"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">
                  Annual Drama Production
                </p>
              </div>
            </div>

            <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <Image
                src="/images/gallery-12.jpg"
                alt="Computer lab"
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white p-4 font-medium">
                  Computer Science Lab
                </p>
              </div>
            </div>
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-colors">
              Load More Photos
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}