import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  AcademicCapIcon,
  BookOpenIcon,
  EyeIcon,
  HeartIcon,
  SparklesIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  ComputerDesktopIcon,
  HomeIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";
import { JSX } from "react";

export const metadata: Metadata = {
  title: "About Us - Ahilya Gautam Vidyapeeth",
  description:
    "Learn about Ahilya Gautam Vidyapeeth's history, mission, values, and our commitment to the community.",
};

export default function AboutPage(): JSX.Element {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center">
        <Image
          src="/images/images2.0/library.webp"
          alt="About Ahilya Gautam Vidyapeeth"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Ahilya Gautam Vidyapeeth
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Rooted in community, dedicated to quality education since 2016.
          </p>
        </div>
      </div>

      {/* Our Story (Replaces History) */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Founded in 2016, Ahilya Gautam Vidyapeeth was born from a simple
                yet powerful idea: to provide high-quality, accessible education
                to the children of our village and surrounding areas.
              </p>
              <p className="text-gray-600 text-lg mb-6">
                We started in a single building with a handful of students and a
                passionate belief in the power of education to transform lives.
                Our founder, a native of this community, envisioned a school
                where children would not only excel academically but also grow
                as confident, kind, and responsible individuals.
              </p>
              <p className="text-gray-600 text-lg">
                Today, we are proud to be a growing institution (up to Class 8),
                nurturing the next generation with a blend of core academics,
                practical skills like computer literacy, and strong moral
                values.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/images/images2.0/student-with-medal.webp"
                  alt="A student from Ahilya Gautam Vidyapeeth"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision (Redesigned) */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Our Mission Card */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4 mx-auto">
                <CheckBadgeIcon className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Our Mission
              </h2>
              <p className="text-gray-600 text-lg">
                To provide a nurturing and challenging learning environment that
                equips every child with the knowledge, skills, and character
                needed to succeed in their future.
              </p>
            </div>

            {/* Our Vision Card */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4 mx-auto">
                <EyeIcon className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Our Vision
              </h2>
              <p className="text-gray-600 text-lg">
                To be a beacon of educational excellence and hope in our
                community, empowering students to become lifelong learners and
                compassionate citizens.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values (Updated Icons) */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard
              icon={<AcademicCapIcon className="h-8 w-8 text-blue-600" />}
              title="Excellence"
              description="We strive for excellence in teaching and learning, encouraging students to achieve their personal best."
            />
            <ValueCard
              icon={<HeartIcon className="h-8 w-8 text-blue-600" />}
              title="Integrity"
              description="We uphold the highest standards of honesty and responsibility in all our actions."
            />
            <ValueCard
              icon={<UserGroupIcon className="h-8 w-8 text-blue-600" />}
              title="Community"
              description="We foster a sense of belonging, respect, and collaboration among students, staff, and families."
            />
            <ValueCard
              icon={<SparklesIcon className="h-8 w-8 text-blue-600" />}
              title="Curiosity"
              description="We nurture a love of learning and encourage students to ask questions and explore new ideas."
            />
          </div>
        </div>
      </section>

      {/* Message from the Founder (Replaces Leadership) */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              A Word From Our Founder
            </h2>
            <div className="text-2xl text-gray-700 italic mb-6 leading-relaxed">
              &ldquo;We built this school not just with bricks and mortar, but
              with a dream for our village. A dream where every child,
              regardless of their background, has the key to unlock their own
              future. That key is education.&rdquo;
            </div>
            <p className="text-lg text-gray-600">
              Our founder remains deeply involved in the school development,
              ensuring we stay true to our original mission: to serve this
              community with dedication and heart.
            </p>
          </div>
        </div>
      </section>

      {/* Our Campus & Facilities (NEW Section) */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 lg:h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/images2.0/computer-lab.webp" // Re-using an existing good image
                alt="School campus facility"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Campus & Facilities
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                We provide a safe, clean, and supportive environment designed
                for learning and growth.
              </p>
              <ul className="space-y-4">
                <FacilityItem
                  icon={<ShieldCheckIcon className="w-6 h-6 text-green-500" />}
                  text="Safe and secure campus with dedicated staff"
                />
                <FacilityItem
                  icon={<HomeIcon className="w-6 h-6 text-green-500" />}
                  text="Bright and airy classrooms"
                />
                <FacilityItem
                  icon={
                    <ComputerDesktopIcon className="w-6 h-6 text-green-500" />
                  }
                  text="Basic computer lab for digital literacy"
                />
                <FacilityItem
                  icon={<BookOpenIcon className="w-6 h-6 text-green-500" />}
                  text="Library and reading corner to foster a love of books"
                />
                <FacilityItem
                  icon={<SparklesIcon className="w-6 h-6 text-green-500" />}
                  text="Playground for sports and physical activities"
                />
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action (NEW Section) */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Community</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Learn more about what makes Ahilya Gautam Vidyapeeth the right
            choice for your child.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/academics"
              className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-full font-medium transition-colors"
            >
              Our Academics
            </Link>
            <Link
              href="/admissions"
              className="bg-transparent border border-white hover:bg-white/10 px-6 py-3 rounded-full font-medium transition-colors"
            >
              Admissions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// --- Reusable Components ---

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ValueCard({ icon, title, description }: ValueCardProps): JSX.Element {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-center transition-transform duration-300 hover:-translate-y-2">
      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

interface FacilityItemProps {
  icon: React.ReactNode;
  text: string;
}

function FacilityItem({ icon, text }: FacilityItemProps): JSX.Element {
  return (
    <li className="flex items-start gap-3">
      <div className="flex-shrink-0 mt-1">{icon}</div>
      <span className="text-lg text-gray-700">{text}</span>
    </li>
  );
}
