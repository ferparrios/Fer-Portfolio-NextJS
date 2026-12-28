import React, { useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import { es } from "i18n/es";
import { en } from "i18n/en";
import { fr } from "i18n/fr";

export const ContactContainer = () => {
  const { locale } = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });
  const copy = locale === "en-US" ? en : locale === "fr-CA" ? fr : es;
  const [status, setStatus] = useState<
    | "idle" | "formSending" | "formWaiting" | "formSuccess"
    | "formError" | "formUnknown" | "formTimeout" | "formNetwork"
  >("idle");
  const loading = status === "formSending" || status === "formWaiting";
  const showFallback = !loading && status !== "idle" && status !== "formSuccess";

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    setErrors((prevErrors) => ({ ...prevErrors, name: "" }));
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setErrors((prevErrors) => ({ ...prevErrors, email: "" }));
  };

  const handleMessageChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    setErrors((prevErrors) => ({ ...prevErrors, message: "" }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;
    setStatus("idle");

    if (!name.trim()) {
      setErrors((prevErrors) => ({ ...prevErrors, name: copy.formNameRequired }));
      return;
    }

    if (!email.trim()) {
      setErrors((prevErrors) => ({ ...prevErrors, email: copy.formEmailRequired }));
      return;
    }

    if (!message.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        message: copy.formMessageRequired,
      }));
      return;
    }
    setStatus("formSending");
    const waiting = window.setTimeout(() => setStatus("formWaiting"), 10000);
    try {
      const { data } = await axios.post(
        "https://formsubmit.co/ajax/fprios112@gmail.com",
        { name: name.trim(), email: email.trim(), message: message.trim() },
        { timeout: 60000, headers: { Accept: "application/json" } }
      );

      if (data?.success === true || data?.success === "true") {
        setName("");
        setEmail("");
        setMessage("");
        setStatus("formSuccess");
      } else if (data?.success === false || data?.success === "false") {
        setStatus("formError");
      } else {
        setStatus("formUnknown");
      }
    } catch (error) {
      if (!axios.isAxiosError(error)) {
        setStatus("formUnknown");
      } else if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT" ||
                 error.response?.status === 408 || error.response?.status === 504) {
        setStatus("formTimeout");
      } else if (!error.response) {
        setStatus("formNetwork");
      } else {
        setStatus(error.response.status < 500 ? "formError" : "formUnknown");
      }
    } finally {
      window.clearTimeout(waiting);
    }
  };

  return (
    <section className="md:my-20" id="contact">
      <div className="px-10 w-10/12 my-4 mx-auto border-2 rounded-3xl shadow-sm max-w-6xl py-8 hover:bg-gray-200">
        <div className="md:flex items-start justify-center">
          <div className="md:w-6/12 md:p-6 pb-6">
            <p className="md:text-3xl text-xl">
              {[
                locale === "es-PE" && es.formMessage,
                locale === "en-US" && en.formMessage,
                locale === "fr-CA" && fr.formMessage,
              ]}
            </p>
          </div>
          <form
            onSubmit={handleSubmit}
            onChange={() => { if (!loading) setStatus("idle"); }}
            method="POST"
            className="md:w-6/12"
          >
            <div className="mb-4">
              <input
                type="text"
                id="name"
                name="name"
                disabled={loading}
                placeholder={copy.formName}
                className={`w-full px-3 py-2 border ${
                  errors.name ? "border-red-500" : "border-gray-300"
                } rounded-md focus:outline-hidden focus:border-blue-500`}
                value={name}
                onChange={handleNameChange}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name}</p>
              )}
            </div>
            <div className="mb-4">
              <input
                type="email"
                id="email"
                name="email"
                disabled={loading}
                placeholder={copy.formEmail}
                className={`w-full px-3 py-2 border ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } rounded-md focus:outline-hidden focus:border-blue-500`}
                value={email}
                onChange={handleEmailChange}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>
            <div className="mb-4">
              <textarea
                id="message"
                name="message"
                rows={4}
                disabled={loading}
                placeholder={copy.formTextArea}
                className={`w-full px-3 py-2 border ${
                  errors.message ? "border-red-500" : "border-gray-300"
                } rounded-md focus:outline-hidden focus:border-blue-500`}
                value={message}
                onChange={handleMessageChange}
              ></textarea>
              {errors.message && (
                <p className="text-red-500 text-sm">{errors.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="disabled:cursor-wait disabled:opacity-60 w-full bg-transparent hover:bg-black text-black font-semibold hover:text-white py-2 px-4 border border-black hover:border-transparent rounded-sm transition duration-500 ease-in-out"
            >
              {loading ? copy.formSending : copy.formButton}
            </button>
            <p
              role="status"
              aria-live="polite"
              className={`mt-3 text-sm font-medium ${
                status === "formSuccess" ? "text-green-800" :
                status === "formError" ? "text-red-800" :
                loading ? "text-gray-700" : "text-amber-800"
              }`}
            >
              {status !== "idle" && status !== "formSending" && copy[status]}
            </p>
            {showFallback && (
              <a
                className="mt-2 inline-block text-sm underline"
                href={`mailto:fprios112@gmail.com?body=${encodeURIComponent(message)}`}
              >
                {copy.formDirect}
              </a>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
