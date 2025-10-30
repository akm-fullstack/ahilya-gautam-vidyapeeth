import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Academics - Ahilya Gautam Vidyapeeth",
  description:
    "Explore our academic programs, curriculum, and faculty at Ahilya Gautam Vidyapeeth.",
};

export default function AcademicsPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="relative h-[50vh] flex items-center justify-center">
        <Image
          src="/images/studentsWithCertificate.webp"
          alt="Academics at Ahilya Gautam Vidyapeeth"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Academic Excellence
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Discover our comprehensive curriculum designed to inspire and
            challenge students
          </p>
        </div>
      </div>

      {/* Academic Philosophy */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Our Academic Philosophy
            </h2>
            <p className="text-gray-600">
              At Ahilya Gautam Vidyapeeth, we believe that education should be
              engaging, challenging, and personalized. Our curriculum is
              designed to foster critical thinking, creativity, and a lifelong
              love of learning. We combine traditional academic rigor with
              innovative teaching methods to prepare students for success in
              college and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            Our Academic Programs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {/* Elementary Program */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative h-64">
                <Image
                  src="/images/elementary-program.jpg"
                  alt="Elementary Program"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Elementary Program (Grades K-5)
                </h3>
                <p className="text-gray-600 mb-6">
                  Our elementary program focuses on building strong foundations
                  in literacy, numeracy, and critical thinking. Students engage
                  in project-based learning that integrates multiple subjects
                  and encourages curiosity and exploration.
                </p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Core subjects: Language Arts, Mathematics, Science, Social
                      Studies
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Specialized instruction in Art, Music, Physical Education
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Introduction to world languages starting in Grade 3
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Middle School Program */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative h-64">
                <Image
                  src="/images/middle-school-program.jpg"
                  alt="Middle School Program"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Middle School Program (Grades 6-8)
                </h3>
                <p className="text-gray-600 mb-6">
                  Our middle school program builds on elementary foundations
                  while preparing students for the rigors of high school.
                  Students develop independence, time management skills, and
                  deeper subject knowledge.
                </p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Advanced courses in Mathematics, Science, and Language
                      Arts
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Elective options including Robotics, Creative Writing, and
                      Drama
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Continued world language instruction with options for
                      Spanish, French, or Mandarin
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* High School Program */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative h-64">
                <Image
                  src="/images/high-school-program.jpg"
                  alt="High School Program"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  High School Program (Grades 9-12)
                </h3>
                <p className="text-gray-600 mb-6">
                  Our high school program prepares students for college and
                  career success through rigorous academics, leadership
                  opportunities, and personalized guidance. Students can choose
                  from a variety of advanced courses and electives to tailor
                  their education to their interests and goals.
                </p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>Advanced Placement (AP) and Honors courses</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>College counseling and career preparation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Specialized tracks in STEM, Arts, and Humanities
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Special Programs */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative h-64">
                <Image
                  src="/images/special-programs.jpg"
                  alt="Special Programs"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Special Programs
                </h3>
                <p className="text-gray-600 mb-6">
                  Ahilya Gautam Vidyapeeth offers several specialized programs
                  to enrich our students&apos; educational experience and
                  provide opportunities for deeper exploration in areas of
                  interest.
                </p>
                <ul className="text-gray-600 space-y-2 mb-6">
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>STEM Innovation Lab with robotics and coding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>Visual and Performing Arts Academy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-blue-600 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Global Studies Program with international exchanges
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Our Faculty
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-center mb-12">
            Our dedicated teachers are experts in their fields with advanced
            degrees and years of experience. They are passionate about education
            and committed to helping each student succeed.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Faculty Member 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative h-64">
                <Image
                  src="/images/faculty-1.jpg"
                  alt="Dr. Robert Miller"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800">
                  Dr. Robert Miller
                </h3>
                <p className="text-blue-600 text-sm mb-2">
                  Science Department Chair
                </p>
                <p className="text-gray-600 text-sm">
                  Ph.D. in Physics from MIT with 15 years of teaching experience
                </p>
              </div>
            </div>

            {/* Faculty Member 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative h-64">
                <Image
                  src="/images/faculty-2.jpg"
                  alt="Ms. Jennifer Lee"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800">
                  Ms. Jennifer Lee
                </h3>
                <p className="text-blue-600 text-sm mb-2">
                  Mathematics Department
                </p>
                <p className="text-gray-600 text-sm">
                  M.S. in Mathematics from Stanford University, former software
                  engineer
                </p>
              </div>
            </div>

            {/* Faculty Member 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative h-64">
                <Image
                  src="/images/faculty-3.jpg"
                  alt="Mr. David Washington"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800">
                  Mr. David Washington
                </h3>
                <p className="text-blue-600 text-sm mb-2">
                  English Department Chair
                </p>
                <p className="text-gray-600 text-sm">
                  M.F.A. in Creative Writing, published author of three novels
                </p>
              </div>
            </div>

            {/* Faculty Member 4 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative h-64">
                <Image
                  src="/images/faculty-4.jpg"
                  alt="Dr. Maria Rodriguez"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800">
                  Dr. Maria Rodriguez
                </h3>
                <p className="text-blue-600 text-sm mb-2">
                  World Languages Department
                </p>
                <p className="text-gray-600 text-sm">
                  Ph.D. in Linguistics, fluent in five languages
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/about"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-colors"
            >
              Learn More About Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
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