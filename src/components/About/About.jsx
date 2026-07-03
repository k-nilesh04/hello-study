import {
  GraduationCap,
  Users,
  Globe,
  Award,
  BookOpen,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const stats = [
  { number: "15+", title: "Years of Experience" },
  { number: "3000+", title: "Students Guided" },
  { number: "25+", title: "Study Destinations" },
  { number: "100+", title: "University Partners" },
];

const services = [
  {
    icon: <GraduationCap size={36} className="text-blue-600" />,
    title: "Admission Counselling",
    desc: "Personalized guidance to help you choose the right university and program.",
  },
  {
    icon: <BookOpen size={36} className="text-blue-600" />,
    title: "Test Preparation",
    desc: "Expert coaching for standardized exams with structured learning plans.",
  },
  {
    icon: <Globe size={36} className="text-blue-600" />,
    title: "Visa Assistance",
    desc: "Complete support for documentation and visa applications.",
  },
  {
    icon: <Award size={36} className="text-blue-600" />,
    title: "Scholarship Guidance",
    desc: "Find funding opportunities and strengthen your scholarship applications.",
  },
];

const team = [
  {
    name: "Academic Mentor",
    role: "Study Abroad Advisor",
  },
  {
    name: "Admissions Expert",
    role: "University Applications",
  },
  {
    name: "Test Prep Coach",
    role: "Exam Preparation",
  },
  {
    name: "Career Consultant",
    role: "Student Success",
  },
];

const About = () => {
  return (
    <>

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">About Us</h1>

          <p className="mt-6 text-lg max-w-3xl mx-auto text-blue-100">
            We help students confidently pursue international education through
            expert mentoring, admission support, and personalized guidance from
            the first consultation to university enrollment.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900"
              alt="Students"
              className="rounded-2xl shadow-xl"
            />
          </div>

          <div>
            <span className="text-blue-600 font-semibold uppercase">
              Our Story
            </span>

            <h2 className="text-4xl font-bold mt-3">
              Helping Students Reach Global Opportunities
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              Every student has different goals, strengths, and aspirations.
              Our approach focuses on understanding individual needs and
              providing tailored guidance for university selection, applications,
              scholarships, and career planning.
            </p>

            <p className="mt-5 text-gray-600 leading-8">
              Our mission is to simplify the study abroad journey by providing
              transparent advice, expert mentorship, and continuous support at
              every stage of the admission process.
            </p>

            <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg flex items-center gap-2">
              Get Started
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl shadow-md p-8 text-center"
            >
              <h2 className="text-4xl font-bold text-blue-600">
                {item.number}
              </h2>

              <p className="mt-3 text-gray-600">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center">
            Why Choose Us?
          </h2>

          <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto">
            We focus on delivering personalized guidance, practical advice, and
            continuous support throughout your study abroad journey.
          </p>

          <div className="grid lg:grid-cols-2 gap-12 mt-16">
            <div className="space-y-6">
              {[
                "Personalized one-to-one guidance",
                "Experienced education consultants",
                "University and course selection support",
                "Scholarship assistance",
                "Visa documentation guidance",
                "Career-focused counselling",
              ].map((item) => (
                <div key={item} className="flex items-center gap-4">
                  <CheckCircle className="text-green-500" />
                  <p className="text-lg">{item}</p>
                </div>
              ))}
            </div>

            <div className="bg-blue-600 text-white rounded-2xl p-10">
              <Users size={50} />

              <h3 className="text-3xl font-bold mt-6">
                Student-Centered Approach
              </h3>

              <p className="mt-5 text-blue-100 leading-8">
                Every student receives customized recommendations based on their
                academic profile, career goals, and preferred study
                destination.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center">
            Our Services
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-xl shadow-lg p-8 hover:-translate-y-2 transition"
              >
                {service.icon}

                <h3 className="text-xl font-bold mt-5">
                  {service.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center">
            Meet Our Team
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white shadow-lg rounded-xl overflow-hidden text-center"
              >
                <div className="h-64 bg-gray-200 flex items-center justify-center">
                  <Users size={80} className="text-gray-400" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold">
                    {member.name}
                  </h3>

                  <p className="text-blue-600 mt-2">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-700 text-white py-20">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold">
            Begin Your Study Abroad Journey
          </h2>

          <p className="mt-5 text-blue-100 text-lg">
            Book a consultation with our experts and take the first step toward
            achieving your international education goals.
          </p>

          <button className="mt-8 bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
            Book a Free Consultation
          </button>
        </div>
      </section>

    </>
  );
};

export default About;