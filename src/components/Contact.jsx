import React from "react";

function Contact() {
  return (
    <section id="contact" className="p-10">

      <h2 className="text-3xl font-bold text-center mb-8">
        Contact Me
      </h2>

      <form className="max-w-xl mx-auto flex flex-col gap-4">

        <input
          type="text"
          placeholder="Your Name"
          className="border p-3 rounded"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="border p-3 rounded"
        />

        <textarea
          placeholder="Your Message"
          className="border p-3 rounded"
        />

        <button className="bg-purple-500 text-white p-3 rounded">
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;



