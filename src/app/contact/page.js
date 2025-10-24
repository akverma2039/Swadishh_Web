export const metadata = {
  title: "Contact Us | Swadishh",
  description:
    "Get in touch with Swadishh — your homemade food platform connecting moms and food lovers in Gurgaon.",
};

export default function Contact() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12 text-gray-800">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-orange-600">
        Contact Us
      </h1>

      <p className="mb-8 text-gray-600 text-center">
        We love hearing from our customers and home chefs! Reach out to us for
        queries, feedback, or partnership opportunities.
      </p>

      {/* Contact Info */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-orange-500">Address</h2>
          <p className="text-gray-700">
            DLF Building, Cyber City Phase-5, Gurugram, Haryana 122016, India
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-orange-500">Reach Us</h2>
          <p className="text-gray-700">
            📧 <strong>Email:</strong> support@swadishh.com <br />
            📞 <strong>Phone:</strong> +91 93118 77312
          </p>
        </div>
      </div>

      {/* Optional Contact Form */}
      <div className="bg-orange-50 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-orange-500">
          Send a Message
        </h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <button
            type="submit"
            className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition"
          >
            Send Message
          </button>
        </form>
      </div>

      <p className="text-sm text-gray-500 mt-10 text-center">
        © {new Date().getFullYear()} Swadishh. All rights reserved.
      </p>
    </section>
  );
}
