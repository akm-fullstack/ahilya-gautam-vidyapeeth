import Image from "next/image";

export const metadata = {
  title: "About Us - Ahilya Gautam Vidyapeeth",
  description:
    "Learn about Ahilya Gautam Vidyapeeth's history, mission, values, and dedicated staff.",
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="relative h-[50vh] flex items-center justify-center">
        <Image
          src="/images/about-hero.jpg"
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
            A tradition of academic excellence and character development since
            2016
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Mission
              </h2>
              <p className="text-gray-600 mb-6">
                Ahilya Gautam Vidyapeeth is dedicated to providing a
                comprehensive, high-quality education that empowers students to
                reach their full potential academically, socially, and
                emotionally. We strive to create a nurturing environment where
                students develop critical thinking skills, creativity, and a
                lifelong love of learning.
              </p>
              <p className="text-gray-600">
                Through innovative teaching methods and a rigorous curriculum,
                we prepare our students to become responsible global citizens
                who contribute positively to society and excel in their chosen
                paths.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Vision
              </h2>
              <p className="text-gray-600 mb-6">
                To be a leading educational institution that inspires
                excellence, fosters innovation, and nurtures well-rounded
                individuals who are prepared to meet the challenges of a rapidly
                changing world.
              </p>
              <p className="text-gray-600">
                We envision a learning community where diversity is celebrated,
                character is valued as highly as academic achievement, and every
                student is empowered to discover their unique potential and
                purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Our History
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-gray-600 mb-6">
                Founded in 2016 by Dr. Elizabeth Morgan, Ahilya Gautam
                Vidyapeeth began as a small school with just 50 students and 5
                teachers. Dr. Morgan vision was to create an educational
                institution that balanced academic rigor with character
                development and creativity.
              </p>
              <p className="text-gray-600 mb-6">
                Over the years, the school has grown significantly, expanding
                its campus, facilities, and programs. In 2005, we opened our
                state-of-the-art science and technology wing, followed by our
                performing arts center in 2010.
              </p>
              <p className="text-gray-600">
                Today, Ahilya Gautam Vidyapeeth serves over 1,200 students from
                diverse backgrounds and has established itself as one of the
                region premier educational institutions, known for its academic
                excellence, innovative teaching methods, and strong community
                spirit.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/images/school-history.jpg"
                  alt="Ahilya Gautam Vidyapeeth History"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Value 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Excellence
              </h3>
              <p className="text-gray-600">
                We strive for excellence in all aspects of education,
                encouraging our students to reach their highest potential.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Respect</h3>
              <p className="text-gray-600">
                We foster mutual respect among students, staff, and the
                community, valuing diversity and inclusion.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Innovation
              </h3>
              <p className="text-gray-600">
                We embrace innovative teaching methods and technologies to
                enhance learning experiences.
              </p>
            </div>

            {/* Value 4 */}
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Integrity
              </h3>
              <p className="text-gray-600">
                We uphold the highest standards of honesty, ethics, and
                accountability in all our actions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Our Leadership Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative h-64">
                <Image
                  src="/images/principal.jpg"
                  alt="Dr. Sarah Williams"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  Dr. Sarah Williams
                </h3>
                <p className="text-blue-600 mb-4">Principal</p>
                <p className="text-gray-600">
                  With over 20 years of experience in education, Dr. Williams
                  leads our school with passion and vision.
                </p>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative h-64">
                <Image
                  src="/images/vice-principal.jpg"
                  alt="Mr. James Chen"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  Mr. James Chen
                </h3>
                <p className="text-blue-600 mb-4">Vice Principal</p>
                <p className="text-gray-600">
                  Mr. Chen oversees academic programs and curriculum
                  development, ensuring educational excellence.
                </p>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative h-64">
                <Image
                  src="/images/admin-director.jpg"
                  alt="Mrs. Lisa Rodriguez"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  Mrs. Lisa Rodriguez
                </h3>
                <p className="text-blue-600 mb-4">Director of Administration</p>
                <p className="text-gray-600">
                  Mrs. Rodriguez manages school operations and ensures a
                  supportive learning environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}