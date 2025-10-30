import Features from "@/components/ui/Features";
import Hero from "@/components/ui/Hero";
import Testimonials from "@/components/ui/Testimonials";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="pt-6">
      <Hero />
      <Features />

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Welcome to Ahilya Gautam Vidyapeeth
              </h2>
              <p className="text-gray-600 mb-6">
                Founded in 2016, Ahilya Gautam Vidyapeeth has been a beacon of
                quality education for over 25 years. Our mission is to provide a
                nurturing environment where students can develop academically,
                socially, and emotionally.
              </p>
              <p className="text-gray-600 mb-6">
                We believe in a holistic approach to education that balances
                academic rigor with character development, creativity, and
                physical well-being. Our dedicated faculty and state-of-the-art
                facilities create an optimal learning environment for students
                to thrive.
              </p>
              <Link
                href="/about"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-colors"
              >
                Learn More About Us
              </Link>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/images2.0/school-gate.webp"
                alt="Ahilya Gautam Vidyapeeth Campus"
                fill
                // className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* News & Events */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Latest News & Events
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Stay updated with the latest happenings at Ahilya Gautam
              Vidyapeeth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* News Item 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image
                  src="/images/news-1.jpg"
                  alt="Annual Science Fair"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-blue-600 font-semibold mb-2">
                  May 15, 2023
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Annual Science Fair Winners Announced
                </h3>
                <p className="text-gray-600 mb-4">
                  Congratulations to all participants and winners of our Annual
                  Science Fair. The creativity and innovation displayed were
                  truly impressive.
                </p>
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read More →
                </Link>
              </div>
            </div>

            {/* News Item 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image
                  src="/images/news-2.jpg"
                  alt="Sports Tournament"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-blue-600 font-semibold mb-2">
                  April 28, 2023
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Ahilya Gautam Vidyapeeth Wins Regional Sports Tournament
                </h3>
                <p className="text-gray-600 mb-4">
                  Our school basketball team emerged victorious in the regional
                  championship, showcasing exceptional teamwork and
                  sportsmanship.
                </p>
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read More →
                </Link>
              </div>
            </div>

            {/* News Item 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image
                  src="/images/news-3.jpg"
                  alt="Art Exhibition"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-blue-600 font-semibold mb-2">
                  April 10, 2023
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Student Art Exhibition Opens to Community
                </h3>
                <p className="text-gray-600 mb-4">
                  The annual student art exhibition is now open to the public,
                  featuring impressive works across various mediums and styles.
                </p>
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read More →
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              href="#"
              className="inline-block border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-full font-medium transition-colors"
            >
              View All News & Events
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Join Ahilya Gautam Vidyapeeth?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Take the first step towards providing your child with an exceptional
            educational experience.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/admissions"
              className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-full font-medium transition-colors"
            >
              Apply Now
            </Link>
            <Link
              href="/contact"
              className="bg-transparent border border-white hover:bg-white/10 px-6 py-3 rounded-full font-medium transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
