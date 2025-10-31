import Features from "@/components/ui/Features";
import Hero from "@/components/ui/Hero";
import Testimonials from "@/components/ui/Testimonials";
import Image from "next/image";
import Link from "next/link";

const events = [
  {
    id: 1,
    date: "October 30, 2025",
    title: "Education Tour at Mithila Haat",
    description:
      "Students enjoyed an educational trip to Mithila Haat, exploring local art, crafts, and the rich heritage of the Mithila region.",
    image: "/images/images2.0/mithila-haat.webp",
    link: "#",
  },
  {
    id: 2,
    date: "October 30, 2025",
    title: "Project Exhibition",
    description:
      "Students showcased their innovative projects and experiments in the annual Project Exhibition, demonstrating creativity, problem-solving skills, and teamwork.",
    image: "/images/images2.0/project-exhibition.webp",
    link: "#",
  },
  {
    id: 3,
    date: "October 30, 2025",
    title: "Rangoli Competition",
    description:
      "A colorful Rangoli competition was held where students showcased their creativity and artistic skills through vibrant designs.",
    image: "/images/images2.0/rangoli.webp",
    link: "",
  },
  {
    id: 4,
    date: "October 30, 2025",
    title: "Sports Events",
    description:
      "Annual sports events brought together students for exciting games and competitions, promoting teamwork, health, and school spirit.",
    image: "/images/images2.0/sports-prize.webp",
    link: "#",
  },
  {
    id: 6,
    date: "October 30, 2025",
    title: "Saraswati Puja Celebration",
    description:
      "The school celebrated Saraswati Puja with prayers, cultural performances, and activities honoring the goddess of knowledge and wisdom.",
    image: "/images/images2.0/saraswati-pooja.webp",
    link: "#",
  },
];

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
                Established in 2016, Ahilya Gautam Vidyapeeth has quickly become
                a beacon of quality education. Our mission is to provide a
                nurturing environment where students can grow academically,
                socially, and emotionally.
              </p>
              <p className="text-gray-600 mb-6">
                We embrace a holistic approach to education, balancing academic
                excellence with character development, creativity, and physical
                well-being. Our dedicated faculty and state-of-the-art
                facilities ensure students have everything they need to thrive.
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
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* News & Events */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Latest News & Events
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Stay updated with the latest happenings at Ahilya Gautam
              Vidyapeeth.
            </p>
          </div>

          {/* Scrollable list */}
          <div className="overflow-x-auto">
            <div className="flex space-x-6 pb-4 snap-x snap-mandatory scroll-smooth">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="flex-none w-80 bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow snap-start"
                >
                  <div className="relative h-48">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-blue-600 font-semibold mb-2">
                      {event.date}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 mb-4 ">{event.description}</p>
                    {/* <Link
                      href={event.link}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Read More →
                    </Link> */}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* View All Button */}
          {/* <div className="text-center mt-10">
            <Link
              href="#"
              className="inline-block border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-full font-medium transition-colors"
            >
              View All News & Events
            </Link>
          </div> */}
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
