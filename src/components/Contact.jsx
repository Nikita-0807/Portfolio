/*import React from "react";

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

*/

import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_aqxkosa",
      "template_n1iru6g",
      form.current,
      "p0o7n1rxEMDr2PTtW"
    )
    .then(
      (result) => {
        alert("Message sent successfully!");
      },
      (error) => {
        alert("Failed to send message.");
      }
    );

    e.target.reset();
  };

  return (
    <section id="contact" className="py-20">

      <h2 className="text-3xl font-bold text-center mb-10">Contact Me</h2>

      <form ref={form} onSubmit={sendEmail} className="max-w-xl mx-auto space-y-4">

        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="w-full p-3 border rounded"
        />

        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          className="w-full p-3 border rounded"
        />

        <textarea
          name="message"
          placeholder="Your Message"
          required
          className="w-full p-3 border rounded"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-3 rounded"
        >
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;

