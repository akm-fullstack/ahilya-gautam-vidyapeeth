import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Admissions - Ahilya Gautam Vidyapeeth",
  description:
    "Learn about the admissions process, requirements, and tuition fees at Ahilya Gautam Vidyapeeth.",
};

export default function AdmissionsPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="relative h-[50vh] flex items-center justify-center">
        <Image
          src="/images/admissions-hero.jpg"
          alt="Admissions at Ahilya Gautam Vidyapeeth"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Join Our Community
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Begin your journey at Ahilya Gautam Vidyapeeth and discover a world
            of opportunities
          </p>
        </div>
      </div>

      {/* Welcome Message */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Welcome to Ahilya Gautam Vidyapeeth Admissions
            </h2>
            <p className="text-gray-600 mb-6">
              Thank you for your interest in Ahilya Gautam Vidyapeeth. We are
              committed to providing a challenging and supportive educational
              environment where students can thrive academically, socially, and
              emotionally.
            </p>
            <p className="text-gray-600">
              Our admissions process is designed to identify students who will
              benefit from our rigorous curriculum and contribute positively to
              our school community. We welcome applications from diverse
              backgrounds and perspectives.
            </p>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            Application Process
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {/* Step 1 */}
              <div className="bg-white p-6 rounded-lg shadow-md relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 pl-6">
                  Inquiry and Campus Tour
                </h3>
                <p className="text-gray-600 mb-4">
                  Begin by submitting an inquiry form or contacting our
                  admissions office. We encourage all prospective families to
                  schedule a campus tour to experience our learning environment
                  firsthand.
                </p>
                <Link
                  href="/contact"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Schedule a Tour →
                </Link>
              </div>

              {/* Step 2 */}
              <div className="bg-white p-6 rounded-lg shadow-md relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 pl-6">
                  Submit Application
                </h3>
                <p className="text-gray-600 mb-4">
                  Complete the online application form and submit all required
                  documents, including academic records, teacher
                  recommendations, and application fee.
                </p>
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Online Application →
                </Link>
              </div>

              {/* Step 3 */}
              <div className="bg-white p-6 rounded-lg shadow-md relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 pl-6">
                  Assessment and Interview
                </h3>
                <p className="text-gray-600 mb-4">
                  Students will complete an age-appropriate assessment to help
                  us understand their academic strengths and needs. Families
                  will also participate in an interview with an admissions
                  representative.
                </p>
              </div>

              {/* Step 4 */}
              <div className="bg-white p-6 rounded-lg shadow-md relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  4
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4 pl-6">
                  Admissions Decision
                </h3>
                <p className="text-gray-600 mb-4">
                  Admissions decisions are made by our committee based on all
                  aspects of the application. Families are typically notified
                  within 2-3 weeks of completing all application requirements.
                </p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-gray-600 italic mb-6">
                &ldquo;The admissions process was thorough but welcoming. We
                felt valued as a family and our child was excited about joining
                Ahilya Gautam Vidyapeeth from day one.&rdquo;
              </p>
              <p className="font-medium text-gray-800">
                — Parent of Current Student
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Requirements */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            Admissions Requirements
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Required Documents
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5"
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
                  <div>
                    <span className="font-semibold text-gray-800">
                      Completed Application Form
                    </span>
                    <p className="text-gray-600">
                      All sections must be filled out completely and accurately.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5"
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
                  <div>
                    <span className="font-semibold text-gray-800">
                      Academic Records
                    </span>
                    <p className="text-gray-600">
                      Transcripts or report cards from the previous two years.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5"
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
                  <div>
                    <span className="font-semibold text-gray-800">
                      Teacher Recommendations
                    </span>
                    <p className="text-gray-600">
                      Two recommendations from current teachers (forms
                      provided).
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5"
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
                  <div>
                    <span className="font-semibold text-gray-800">
                      Standardized Test Results
                    </span>
                    <p className="text-gray-600">
                      If available (not required for all grade levels).
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5"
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
                  <div>
                    <span className="font-semibold text-gray-800">
                      Application Fee
                    </span>
                    <p className="text-gray-600">
                      Non-refundable $75 application processing fee.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/admissions-requirements.jpg"
                alt="Student working on application"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tuition and Fees */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            Tuition and Fees
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
              <div className="bg-blue-600 text-white p-4">
                <h3 className="text-xl font-bold">2023-2024 Academic Year</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">
                      Elementary School (K-5)
                    </h4>
                    <p className="text-gray-600 mb-2">
                      Annual Tuition:{" "}
                      <span className="font-semibold">$18,500</span>
                    </p>
                    <p className="text-gray-600 mb-2">
                      New Student Fee:{" "}
                      <span className="font-semibold">$1,500</span> (one-time)
                    </p>
                    <p className="text-gray-600">
                      Activity Fee: <span className="font-semibold">$800</span>{" "}
                      per year
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">
                      Middle School (6-8)
                    </h4>
                    <p className="text-gray-600 mb-2">
                      Annual Tuition:{" "}
                      <span className="font-semibold">$20,500</span>
                    </p>
                    <p className="text-gray-600 mb-2">
                      New Student Fee:{" "}
                      <span className="font-semibold">$1,500</span> (one-time)
                    </p>
                    <p className="text-gray-600">
                      Activity Fee:{" "}
                      <span className="font-semibold">$1,000</span> per year
                    </p>
                  </div>
                </div>
                <div className="h-px bg-gray-200 my-6"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">
                      High School (9-12)
                    </h4>
                    <p className="text-gray-600 mb-2">
                      Annual Tuition:{" "}
                      <span className="font-semibold">$22,500</span>
                    </p>
                    <p className="text-gray-600 mb-2">
                      New Student Fee:{" "}
                      <span className="font-semibold">$1,500</span> (one-time)
                    </p>
                    <p className="text-gray-600">
                      Activity Fee:{" "}
                      <span className="font-semibold">$1,200</span> per year
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">
                      Additional Fees
                    </h4>
                    <p className="text-gray-600 mb-2">
                      Technology Fee:{" "}
                      <span className="font-semibold">$500</span> per year
                    </p>
                    <p className="text-gray-600 mb-2">
                      Lunch Program:{" "}
                      <span className="font-semibold">$1,200</span> per year
                      (optional)
                    </p>
                    <p className="text-gray-600">
                      Transportation:{" "}
                      <span className="font-semibold">$1,800</span> per year
                      (optional)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Financial Aid and Scholarships
            </h3>
            <p className="text-gray-600 mb-6">
              Ahilya Gautam Vidyapeeth is committed to making quality education
              accessible to qualified students from diverse socioeconomic
              backgrounds. We offer need-based financial aid and merit
              scholarships to eligible families.
            </p>
            <p className="text-gray-600 mb-8">
              Financial aid applications are reviewed separately from admission
              applications and do not influence admissions decisions. Families
              interested in financial assistance should complete the financial
              aid application by February 15th for priority consideration.
            </p>

            <div className="flex justify-center">
              <Link
                href="/contact"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-colors"
              >
                Contact Financial Aid Office
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Take the first step towards providing your child with an exceptional
            educational experience at Ahilya Gautam Vidyapeeth.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="#"
              className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-full font-medium transition-colors"
            >
              Apply Now
            </Link>
            <Link
              href="/contact"
              className="bg-transparent border border-white hover:bg-white/10 px-6 py-3 rounded-full font-medium transition-colors"
            >
              Request Information
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}