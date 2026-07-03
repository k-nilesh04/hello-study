import { MapPin, Phone, Mail, Clock, Globe2, Users, Send } from "lucide-react";

const Contact = () => {
  return (
    <>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">Contact Us</h1>

          <p className="mt-6 text-lg text-blue-100 max-w-3xl mx-auto">
            Have questions about studying abroad? We're here to guide you every
            step of the way. Reach out to our experts today.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <div>

            <h2 className="text-4xl font-bold text-gray-900">
              Get In Touch
            </h2>

            <p className="mt-5 text-gray-600 leading-8">
              Whether you need admission guidance, exam preparation,
              scholarship assistance, or visa support, our team is ready to
              help you.
            </p>

            <div className="space-y-8 mt-10">

              <div className="flex gap-5">
                <MapPin className="text-blue-600" size={28} />

                <div>
                  <h3 className="font-bold text-lg">
                    Address
                  </h3>

                  <p className="text-gray-600">
                    New Delhi, India
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <Phone className="text-blue-600" size={28} />

                <div>
                  <h3 className="font-bold text-lg">
                    Phone
                  </h3>

                  <p className="text-gray-600">
                    +91 88264 92435
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <Mail className="text-blue-600" size={28} />

                <div>
                  <h3 className="font-bold text-lg">
                    Email
                  </h3>

                  <p className="text-gray-600">
                    support@hellostudy.org
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <Clock className="text-blue-600" size={28} />

                <div>
                  <h3 className="font-bold text-lg">
                    Office Hours
                  </h3>

                  <p className="text-gray-600">
                    Monday - Saturday
                  </p>

                  <p className="text-gray-600">
                    9:00 AM - 6:00 PM
                  </p>
                </div>
              </div>

            </div>

            {/* Social */}
            <div className="mt-10">

              <h3 className="font-bold text-xl mb-5">
                Follow Us
              </h3>

              <div className="flex gap-4">

                <a
                  href="#"
                  className="bg-blue-600 p-3 rounded-full text-white hover:bg-blue-700"
                >
                  <Globe2 size={20} />
                </a>

                <a
                  href="#"
                  className="bg-pink-600 p-3 rounded-full text-white hover:bg-pink-700"
                >
                  <Users size={20} />
                </a>

                <a
                  href="#"
                  className="bg-sky-600 p-3 rounded-full text-white hover:bg-sky-700"
                >
                  <Mail size={20} />
                </a>

                <a
                  href="#"
                  className="bg-red-600 p-3 rounded-full text-white hover:bg-red-700"
                >
                  <Phone size={20} />
                </a>

              </div>

            </div>

          </div>

          {/* Right Side Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">

            <h2 className="text-3xl font-bold">
              Send us a Message
            </h2>

            <form className="mt-8 space-y-6">

              <div className="grid md:grid-cols-2 gap-5">

                <input
                  type="text"
                  placeholder="First Name"
                  className="border rounded-lg p-4 focus:ring-2 focus:ring-blue-600 outline-none"
                />

                <input
                  type="text"
                  placeholder="Last Name"
                  className="border rounded-lg p-4 focus:ring-2 focus:ring-blue-600 outline-none"
                />

              </div>

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-600 outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-600 outline-none"
              />

              <select className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-600 outline-none">
                <option>Select Exam</option>
                <option>GRE</option>
                <option>GMAT</option>
                <option>SAT</option>
                <option>IELTS</option>
                <option>TOEFL</option>
                <option>PTE</option>
              </select>

              <select className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-600 outline-none">
                <option>Preferred Study Destination</option>
                <option>USA</option>
                <option>Canada</option>
                <option>United Kingdom</option>
                <option>Australia</option>
                <option>Germany</option>
                <option>Ireland</option>
              </select>

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-600 outline-none"
              ></textarea>

              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-3"
              >
                <Send size={18} />
                Send Message
              </button>

            </form>

          </div>

        </div>
      </section>

      {/* Google Map */}
      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto rounded-2xl overflow-hidden shadow-lg">

          <iframe
            title="Google Map"
            src="https://www.google.com/maps?q=Hello+Study+Global+Personalized+Test+Prep+&+Study+Abroad+Experts,+Dwarka,+Sector+10,+New+Delhi&output=embed"
            width="100%"
            height="450"
            allowFullScreen=""
            loading="lazy"
          ></iframe>

        </div>
      </section>

    </>
  );
};

export default Contact;