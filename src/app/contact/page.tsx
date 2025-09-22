import React from "react";

const Contact: React.FC = () => (
  <main className="max-w-4xl mx-auto px-6 py-20 text-center">
    <h1 className="text-5xl font-bold text-indigo-600 mb-8">Contact Us</h1>
    <p className="text-gray-700 mb-10">
      Interested in exhibiting or learning more about our collections? Get in touch.
    </p>

    <form className="bg-white p-6 rounded-xl shadow-md space-y-4 text-left">
      <input
        type="text"
        placeholder="Your Name"
        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <textarea
        placeholder="Your Message"
        rows={4}
        className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      ></textarea>
      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
      >
        Send
      </button>
    </form>
  </main>
);

export default Contact;
