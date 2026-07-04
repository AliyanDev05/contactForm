import React, { useState } from "react";
import Button from "./Button";
import SupportIllustration from "./SupportIllustration";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", text: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log(form);
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto px-6 py-16 items-center">
      {/* Left column */}
      <div>
        <h1 className="font-bold text-4xl leading-[1.05] text-black mb-4">
          CONTACT US
        </h1>
        <p className="text-sm text-gray-500 max-w-md mb-8 uppercase">
          Let's connect: we're here to help, and we'd love to hear from you!
          Whether you have a question, comment, or just want to chat, you can
          reach out to us through the contact form of this page, or by phone,
          email, or social media.
        </p>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <Button text="VIA SUPPORT CHAT" iconSrc="/chat-icon.svg" />
          <Button text="VIA CALL" iconSrc="/call-icon.svg" />
        </div>
        <Button text="VIA EMAIL FORM" iconSrc="/mail-icon.svg" variant="outline" fullWidth className="mb-6" />

        {/* Form */}
        <div className="space-y-5">
          <div className="relative border border-gray-300 rounded-none px-4 pt-3 pb-2">
            <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-500">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full outline-none text-sm"
            />
          </div>

          <div className="relative border border-gray-300 px-4 pt-3 pb-2">
            <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-500">
              E-Mail
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full outline-none text-sm"
            />
          </div>

          <div className="relative border border-gray-300 px-4 pt-3 pb-2">
            <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-500">
              Text
            </label>
            <textarea
              name="text"
              rows={4}
              value={form.text}
              onChange={handleChange}
              className="w-full outline-none text-sm resize-none"
            />
          </div>

          <Button text="SUBMIT" onClick={handleSubmit} />
        </div>
      </div>

      {/* Right column: illustration */}
      <div className="flex justify-center">
        <SupportIllustration />
      </div>
    </section>
  );
};

export default Contact;