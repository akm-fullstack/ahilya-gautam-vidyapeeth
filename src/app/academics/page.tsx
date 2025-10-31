import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import React, { JSX } from "react";

export const metadata: Metadata = {
  title: "Academics - Ahilya Gautam Vidyapeeth",
  description:
    "Explore our academic programs, curriculum, and faculty at Ahilya Gautam Vidyapeeth.",
};

export default function AcademicsPage(): JSX.Element {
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
            Discover our curriculum designed to inspire and challenge students
            up to Class 8.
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
            <p className="text-gray-600 text-lg">
              At Ahilya Gautam Vidyapeeth, we believe education should be
              engaging, practical, and rooted in our community values. Our
              curriculum (up to Class 8) is designed to foster critical
              thinking, creativity, and a lifelong love of learning, preparing
              students for their future.
            </p>
          </div>
        </div>
      </section>

      {/* Holistic Approach to Education */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              A Holistic Approach to Education
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our curriculum focuses on the complete development of a child,
              covering core academics, modern skills, and personal growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Card 1: Foundational Education */}
            <ProgramCard
              icon={<BookOpenIcon />}
              title="Foundational Education (K-8)"
              description="Building a strong base in core subjects to ensure every child is a confident learner."
              features={[
                "Core Subjects: Hindi, English, Mathematics, Science, and Social Studies",
                "Focus on basic literacy and numeracy skills",
                "Activity-based and interactive classroom learning",
              ]}
            />

            {/* Card 2: Digital Literacy */}
            <ProgramCard
              icon={<ComputerDesktopIcon />}
              title="Digital Literacy"
              description="Equipping students with essential computer skills for the modern world."
              features={[
                "Basic computer operations and fundamentals",
                "Introduction to tools like MS Paint and MS Word",
                "Awareness of safe and responsible technology use",
              ]}
            />

            {/* Card 3: Holistic Development */}
            <ProgramCard
              icon={<SparklesIcon />}
              title="Holistic Development"
              description="Nurturing talent and character beyond textbooks through sports, arts, and cultural activities."
              features={[
                "Physical education including local sports (e.g., Kabaddi, Kho-Kho)",
                "Drawing, singing, and cultural programs",
                "Moral science and community values",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Section: Medium of Instruction & Curriculum */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            Curriculum & Instruction
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Medium of Instruction Card */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4 mx-auto">
                <ChatBubbleLeftRightIcon />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Medium of Instruction
              </h3>
              <p className="text-gray-600 text-lg">
                Our primary medium of instruction is <strong>Hindi</strong>,
                ensuring that students can learn complex concepts in their
                native language. <strong>English</strong> is taught as a key
                second language from Class 1 onwards to prepare students for
                higher education.
              </p>
            </div>

            {/* Curriculum Card */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4 mx-auto">
                <ClipboardDocumentListIcon />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Our Curriculum
              </h3>
              <p className="text-gray-600 text-lg">
                We follow the curriculum prescribed by the{" "}
                <strong>Bihar School Examination Board (BSEB)</strong>. Our
                teaching is supplemented with practical activities, community
                projects, and moral science to ensure a well-rounded education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* School Timings Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            School Timings
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Summer Timings Card */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden text-center">
              <div className="p-6 bg-yellow-400">
                <SunIcon className="w-12 h-12 text-white mx-auto" />
                <h3 className="text-2xl font-bold text-white mt-2">
                  Summer Timings
                </h3>
              </div>
              <div className="p-8 space-y-3">
                <p className="text-gray-700 text-lg">
                  <span className="font-semibold">School:</span> 7:30 AM – 1:30
                  PM
                </p>
                <p className="text-gray-700 text-lg">
                  <span className="font-semibold">Office:</span> 7:30 AM – 2:00
                  PM
                </p>
              </div>
            </div>

            {/* Winter Timings Card */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden text-center">
              <div className="p-6 bg-blue-500">
                <SnowflakeIcon className="w-12 h-12 text-white mx-auto" />
                <h3 className="text-2xl font-bold text-white mt-2">
                  Winter Timings
                </h3>
              </div>
              <div className="p-8 space-y-3">
                <p className="text-gray-700 text-lg">
                  <span className="font-semibold">School:</span> 8:30 AM – 2:30
                  PM
                </p>
                <p className="text-gray-700 text-lg">
                  <span className="font-semibold">Office:</span> 8:30 AM – 3:00
                  PM
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-gray-500 mt-12 text-center max-w-2xl mx-auto">
            Note: Timings are subject to change based on weather conditions and
            government advisories.
          </p>
        </div>
      </section>
    </div>
  );
}

// --- Reusable Components ---

interface ProgramCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

function ProgramCard({
  icon,
  title,
  description,
  features,
}: ProgramCardProps): JSX.Element {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg transition-transform duration-300 hover:-translate-y-2">
      <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <ul className="space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// --- Icon Components (Embedded for simplicity) ---

type IconProps = React.SVGProps<SVGSVGElement>;

function BookOpenIcon(): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="w-8 h-8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18c-2.305 0-4.408.867-6 2.292m0-14.25v14.25"
      />
    </svg>
  );
}

function ComputerDesktopIcon(): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="w-8 h-8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-1.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"
      />
    </svg>
  );
}

function SparklesIcon(): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="w-8 h-8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM18 12l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 18l-1.035.259a3.375 3.375 0 00-2.456 2.456L18 21.75l-.259-1.035a3.375 3.375 0 00-2.456-2.456L14.25 18l1.035-.259a3.375 3.375 0 002.456-2.456L18 12z"
      />
    </svg>
  );
}

function ChatBubbleLeftRightIcon(): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="w-8 h-8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.72 3.72a.75.75 0 01-1.06 0l-3.72-3.72C.847 17.1 0 16.136 0 15v-4.286c0-.97.616-1.813 1.5-2.097V6.75A2.25 2.25 0 013.75 4.5h16.5a2.25 2.25 0 012.25 2.25v1.761zM16.5 6.75v.258a.75.75 0 01-.22.53l-3 3a.75.75 0 01-1.06 0l-3-3a.75.75 0 01-.22-.53V6.75h7.5z"
      />
    </svg>
  );
}

function ClipboardDocumentListIcon(): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="w-8 h-8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75c0-.231-.035-.454-.1-.664M6.75 7.5H4.875c-1.125 0-2.131.912-2.131 2.031v9.718c0 1.12.906 2.031 2.131 2.031h9.75c1.12 0 2.031-.912 2.031-2.031V9.531c0-1.12-.91-2.031-2.031-2.031H9.75S7.5 7.5 6.75 7.5z"
      />
    </svg>
  );
}

function SunIcon(props: IconProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-6.364-.386l1.591-1.591M3 12h2.25m.386-6.364l1.591 1.591M12 12a2.25 2.25 0 00-2.25 2.25v.01c0 1.24.984 2.24 2.2 2.24h.05a2.25 2.25 0 002.25-2.25v-.01c0-1.24-.984-2.24-2.2-2.24h-.05z"
      />
    </svg>
  );
}

function SnowflakeIcon(props: IconProps): JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 4.5v15m7.5-7.5h-15M5.464 5.464l13.072 13.072m-13.072 0L18.536 5.464"
      />
    </svg>
  );
}
