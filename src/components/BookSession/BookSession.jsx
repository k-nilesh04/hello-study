
import {
  Clock,
  Calendar,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

const sessions = [
  {
    title: "Digital SAT Demo",
    duration: "1 Hour",
    description:
      "Understand the Digital SAT format, adaptive testing, and preparation strategy.",
  },
  {
    title: "GRE Strategy Session",
    duration: "1 Hour",
    description:
      "Learn about the GRE syllabus, scoring, and personalized preparation roadmap.",
  },
  {
    title: "GMAT Focus Session",
    duration: "45 Minutes",
    description:
      "Explore GMAT Focus Edition with expert guidance and study planning.",
  },
  {
    title: "IELTS Demo Class",
    duration: "45 Minutes",
    description:
      "Improve your Listening, Reading, Writing, and Speaking approach.",
  },
  {
    title: "TOEFL Demo",
    duration: "45 Minutes",
    description:
      "Discover TOEFL preparation techniques and exam-day strategies.",
  },
  {
    title: "PTE Introduction",
    duration: "30 Minutes",
    description:
      "Get familiar with the computer-based PTE exam and scoring system.",
  },
  {
    title: "ACT Preparation",
    duration: "1 Hour",
    description:
      "Overview of ACT sections with effective preparation techniques.",
  },
  {
    title: "Study Abroad Counselling",
    duration: "30 Minutes",
    description:
      "One-on-one consultation to discuss universities, countries, and career goals.",
  },
];

const BookSession = () => {
  return (
    <>

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
              Free Consultation
            </span>

            <h1 className="text-5xl font-bold mt-6 leading-tight">
              Book Your Personalized Study Abroad Session
            </h1>

            <p className="mt-6 text-lg text-blue-100">
              Meet with experienced mentors to discuss your academic goals,
              exam preparation, university selection, and study abroad plans.
            </p>

            <button className="mt-8 bg-white text-blue-700 px-7 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Schedule Free Session
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-gray-800">
            <GraduationCap className="w-14 h-14 text-blue-600 mb-4" />

            <h2 className="text-2xl font-bold">
              Why Book a Session?
            </h2>

            <ul className="mt-6 space-y-4 text-gray-600">
              <li>✔ Personalized learning roadmap</li>
              <li>✔ University & course guidance</li>
              <li>✔ Scholarship opportunities</li>
              <li>✔ Visa and application advice</li>
              <li>✔ Expert career counselling</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold">
            Choose a Session That Fits Your Goals
          </h2>

          <p className="mt-6 text-gray-600 leading-8">
            Whether you're preparing for an entrance exam or planning your
            international education journey, our mentors provide tailored
            guidance to help you move forward with confidence.
          </p>
        </div>
      </section>

      {/* Session Cards */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sessions.map((session) => (
              <div
                key={session.title}
                className="bg-white rounded-xl shadow-lg border hover:-translate-y-2 transition duration-300"
              >
                <div className="bg-blue-600 text-white p-6 rounded-t-xl">
                  <h3 className="text-2xl font-bold">
                    {session.title}
                  </h3>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 leading-7">
                    {session.description}
                  </p>

                  <div className="flex items-center gap-2 mt-5 text-gray-500">
                    <Clock size={18} />
                    {session.duration}
                  </div>

                  <div className="flex items-center gap-2 mt-3 text-green-600 font-semibold">
                    Free Demo Session
                  </div>

                  <button className="mt-6 w-full bg-blue-600 cursor-pointer hover:bg-blue-700 text-white py-3 rounded-lg flex justify-center items-center gap-2">
                    <Calendar size={18} />
                    Book Now
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
};

export default BookSession;