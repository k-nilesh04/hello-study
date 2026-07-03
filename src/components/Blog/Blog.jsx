
import { Search, Clock, User, ArrowRight } from "lucide-react";

const blogs = [
  {
    title: "The Hidden Advantage of Research Experience",
    author: "Garima Arora",
    read: "4 min read",
    date: "4 Days Ago",
    category: "Research",
    image: "https://images.pexels.com/photos/6147369/pexels-photo-6147369.jpeg",
    description:
      "Discover how research experience can strengthen your university application and help you stand out.",
  },
  {
    title: "Top MS Programs Without GRE",
    author: "Garima Arora",
    read: "4 min read",
    date: "Jun 24",
    category: "Study Abroad",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    description:
      "Many universities now waive GRE requirements. Learn where you can apply.",
  },
  {
    title: "SAT & Scholarships",
    author: "Ishani Arora",
    read: "2 min read",
    date: "Jun 23",
    category: "SAT",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    description:
      "Explore scholarship opportunities available with a strong SAT score.",
  },
  {
    title: "AI vs Data Science",
    author: "Garima Arora",
    read: "4 min read",
    date: "Jun 21",
    category: "Career",
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f",
    description:
      "Compare AI and Data Science to decide which career path fits your goals.",
  },
  {
    title: "Study in Japan",
    author: "Garima Arora",
    read: "3 min read",
    date: "Jun 13",
    category: "Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
    description:
      "Understand post-study work opportunities and career prospects in Japan.",
  },
  {
    title: "AI vs Computer Science",
    author: "Ishani Arora",
    read: "4 min read",
    date: "Jun 12",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    description:
      "A detailed comparison between AI and Computer Science degrees.",
  },
];

export default function Blog() {
  return (
    <>

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">Our Blogs</h1>
          <p className="mt-6 text-blue-100 text-lg max-w-3xl mx-auto">
            Explore articles on study abroad, scholarships, university
            admissions, career planning, and exam preparation.
          </p>

          <div className="mt-10 max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-4 text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search blogs..."
              className="w-full py-4 pl-12 pr-4 rounded-lg text-black outline-none"
            />
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-10">
            Featured Article
          </h2>

          <div className="bg-white rounded-2xl overflow-hidden shadow-lg lg:flex">
            <img
              src={blogs[0].image}
              alt={blogs[0].title}
              className="lg:w-1/2 h-80 object-cover"
            />

            <div className="p-8 lg:w-1/2">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                {blogs[0].category}
              </span>

              <h2 className="text-3xl font-bold mt-5">
                {blogs[0].title}
              </h2>

              <p className="text-gray-600 mt-5">
                {blogs[0].description}
              </p>

              <div className="flex gap-6 mt-6 text-gray-500 text-sm">
                <span className="flex items-center gap-2">
                  <User size={16} />
                  {blogs[0].author}
                </span>

                <span className="flex items-center gap-2">
                  <Clock size={16} />
                  {blogs[0].read}
                </span>
              </div>

              <button className="mt-8 bg-blue-600 cursor-pointer hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2">
                Read More
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Latest Articles
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog, index) => (
              <div
                key={index}
                className="bg-white rounded-xl flex flex-col justify-between shadow-lg overflow-hidden hover:-translate-y-2 transition"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <span className="text-blue-600 text-sm font-semibold">
                    {blog.category}
                  </span>

                  <h3 className="text-2xl font-bold mt-3">
                    {blog.title}
                  </h3>

                  <p className="text-gray-600 mt-4">
                    {blog.description}
                  </p>

                  <div className="flex justify-between text-sm text-gray-500 mt-6">
                    <span>{blog.author}</span>
                    <span>{blog.read}</span>
                  </div>

                  <button className="mt-6 w-full bg-blue-600 cursor-pointer hover:bg-blue-700 text-white py-3 rounded-lg">
                    Read Article
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-700 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold">
            Never Miss a Study Abroad Update
          </h2>

          <p className="mt-5 text-blue-100">
            Subscribe to receive the latest blogs, scholarships, university
            updates, and exam preparation tips.
          </p>

          <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-5 py-3 rounded-lg text-black w-full md:w-96"
            />

            <button className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg">
              Subscribe
            </button>
          </div>
        </div>
      </section>

    </>
  );
}