"use client";

import React, { useState } from "react";

const Contact = () => {
  const [result, setResult] = useState<string>("");

  const onSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setResult("Sending....");

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append(
      "access_key",
      "ba585a26-d67d-4a86-9ad8-4462d2cee005"
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      const data: {
        success?: boolean;
        message?: string;
      } = await response.json();

      if (response.ok && data.success) {
        setResult("Form Submitted Successfully");
        form.reset();
      } else {
        console.error(
          "Form submission error:",
          data
        );

        setResult(
          data.message ||
            "Submission failed. Please try again."
        );
      }
    } catch (error) {
      console.error(
        "Network error:",
        error
      );

      setResult(
        "Network error. Please try again."
      );
    }
  };

  return (
    <div
      id="contact"
      className='w-full px-[12%] py-10 scroll-mt-20 bg-[url("/footer-bg-color.png")] bg-no-repeat bg-center bg-[length:90%_auto]'
    >
      {/* ================= HEADER ================= */}

      <h2 className="text-center text-5xl font-[var(--font-ovo)]">
        Get in touch
      </h2>

      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-[var(--font-ovo)]">
        If you have any questions, comments or feedback,
        feel free to reach out to me.
      </p>


      {/* ================= CONTACT FORM ================= */}

      <form
        onSubmit={onSubmit}
        className="max-w-2xl mx-auto"
      >

        {/* Name & Email */}

        <div className="grid grid-cols-auto gap-6 mt-10 mb-8">

          <input
            type="text"
            placeholder="Enter Your Name"
            required
            name="name"
            className="
              flex-1
              p-3
              outline-none
              border
              border-gray-300
              rounded-md
              bg-gray-100
              text-gray-900
              placeholder:text-gray-500
              focus:border-gray-500
              focus:ring-1
              focus:ring-gray-400
              transition
            "
          />

          <input
            type="email"
            placeholder="Enter Your Email"
            required
            name="email"
            className="
              flex-1
              p-3
              outline-none
              border
              border-gray-300
              rounded-md
              bg-gray-100
              text-gray-900
              placeholder:text-gray-500
              focus:border-gray-500
              focus:ring-1
              focus:ring-gray-400
              transition
            "
          />

        </div>


        {/* Message */}

        <textarea
          rows={6}
          placeholder="Enter Your Message"
          required
          name="message"
          className="
            w-full
            p-4
            outline-none
            border
            border-gray-300
            rounded-md
            bg-gray-100
            text-gray-900
            placeholder:text-gray-500
            focus:border-gray-500
            focus:ring-1
            focus:ring-gray-400
            transition
            mb-6
            resize-none
          "
        />


        {/* Submit Button */}

        <button
          type="submit"
          className="
            py-3
            px-8
            w-max
            flex
            items-center
            justify-center
            gap-2
            bg-black/80
            text-white
            rounded-full
            mx-auto
            hover:bg-black
            duration-300
            transition
            disabled:opacity-50
          "
        >
          Send Message
        </button>


        {/* Result */}

        {result && (
          <p className="mt-4 text-center text-sm text-gray-600">
            {result}
          </p>
        )}

      </form>
    </div>
  );
};

export default Contact;