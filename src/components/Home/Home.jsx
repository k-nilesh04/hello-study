import {
  GraduationCap,
  Globe2,
  Award,
  Users,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import React from 'react'
import { Link } from 'react-router-dom';


const countries = [
  "Canada",
  "Australia",
  "United Kingdom",
  "USA",
  "Germany",
  "Ireland",
];

const services = [
  {
    title: "Career Counselling",
    icon: <Users className="w-10 h-10 text-blue-600" />,
  },
  {
    title: "University Selection",
    icon: <GraduationCap className="w-10 h-10 text-blue-600" />,
  },
  {
    title: "Visa Assistance",
    icon: <Globe2 className="w-10 h-10 text-blue-600" />,
  },
  {
    title: "Scholarship Guidance",
    icon: <Award className="w-10 h-10 text-blue-600" />,
  },
];

const Home = () => {
  return (
    <>

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
              Your one stop solution to Study Abroad!
            </span>

            <h1 className="text-5xl font-bold mt-6 leading-tight">
              Start Your Global Education Journey Today
            </h1>

            <p className="mt-6 text-lg text-blue-100">
              Get expert guidance for admissions, scholarships, visa support,
              and university selection from experienced counselors.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
                Book Free Session
              </button>

              <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-700 transition">
                Explore Universities
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 text-gray-800">
            <h2 className="text-2xl font-bold mb-6">
              Free Consultation
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg p-3"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded-lg p-3"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-lg p-3"
              />

              <select className="w-full border rounded-lg p-3">
                <option>Select Preferred Country</option>
                {countries.map((country) => (
                  <option key={country}>{country}</option>
                ))}
              </select>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold">
                Submit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            ["10K+", "Students Guided"],
            ["250+", "Universities"],
            ["20+", "Countries"],
            ["98%", "Visa Success"],
          ].map(([value, label]) => (
            <div key={label} className="shadow-lg rounded-xl p-8">
              <h2 className="text-4xl font-bold text-blue-600">{value}</h2>
              <p className="mt-2 text-gray-600">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center">
            Our Services
          </h2>

          <p className="text-center text-gray-600 mt-4">
            Everything you need to achieve your dream of studying abroad.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-xl shadow-lg p-8 text-center hover:-translate-y-2 transition"
              >
                <div className="flex justify-center">{service.icon}</div>

                <h3 className="font-bold text-xl mt-5">
                  {service.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  Professional support tailored for every student.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center">
            Popular Study Destinations
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {countries.map((country) => (
              <div
                key={country}
                className="bg-blue-600 text-white rounded-2xl p-10 text-center hover:bg-blue-700 transition"
              >
                <Globe2 className="mx-auto w-12 h-12 mb-5" />

                <h3 className="text-2xl font-bold">
                  {country}
                </h3>

                <button className="mt-6 bg-white text-blue-600 px-5 py-2 rounded-lg font-semibold">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold">
              Why Choose Us?
            </h2>

            <div className="space-y-5 mt-8">
              {[
                "Experienced Counsellors",
                "Top University Partnerships",
                "Complete Visa Assistance",
                "Scholarship Support",
                "End-to-End Admission Guidance",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="text-green-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-10 text-gray-800">
            <h3 className="text-3xl font-bold">
              Ready to Study Abroad?
            </h3>

            <p className="mt-5 text-gray-600">
              Connect with our experts today and begin your admission journey.
            </p>

            <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700">
              Get Started
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center">
            Student Success Stories
          </h2>

          <div className="grid lg:grid-cols-3 gap-8 mt-14">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white shadow-lg rounded-xl p-8"
              >
                <p className="text-gray-600">
                  "The guidance throughout the admission and visa process was
                  excellent. Everything became much easier."
                </p>

                <h3 className="font-bold mt-6">Student Name</h3>

                <p className="text-blue-600">
                  University of Example
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-5xl font-bold">
            Your Dream University Awaits
          </h2>

          <p className="mt-6 text-lg text-blue-100">
            Book a free counseling session and take the first step toward your
            international education.
          </p>

          <button className="mt-10 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100">
            Book Free Consultation
          </button>
        </div>
      </section>

    </>
  );
};

export default Home;