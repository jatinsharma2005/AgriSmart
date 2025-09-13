"use client";

const ContactPage= ()=> {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#f0f7eb] to-[#ffffff] flex flex-col items-center justify-center px-6 py-16">
      {/* Headline */}
      <h1 className="text-5xl font-extrabold text-[#2f3e1e] mb-4 text-center">
        📬 Contact Us
      </h1>
      <p className="text-gray-700 mb-12 text-center max-w-2xl">
        Have a question or need support? Reach out to our team and we’ll get back to you promptly.
      </p>

      {/* Contact Form */}
      <div className="bg-white rounded-3xl shadow-lg w-[30vw]  p-[2vw] ">
        <form className="flex flex-col gap-6">
          {/* Name */}
          <div className="flex flex-col">
            <label htmlFor="name" className="text-[#4d5d2c] font-semibold mb-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label htmlFor="email" className="text-[#4d5d2c] font-semibold mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col">
            <label htmlFor="message" className="text-[#4d5d2c] font-semibold mb-1">
              Message
            </label>
            <textarea
              id="message"
              rows={6}
              placeholder="Your Message"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-[#71873f] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#5c6d32] transition"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Contact Info */}
      <div className="mt-12 text-center text-gray-700">
        <p>Email: <span className="font-medium text-[#71873f]">support@agrismart.com</span></p>
        <p>Phone: <span className="font-medium text-[#71873f]">+91 98765 43210</span></p>
        <p>Location: <span className="font-medium text-[#71873f]">New Delhi, India</span></p>
      </div>
    </section>
  );
}

export default ContactPage;