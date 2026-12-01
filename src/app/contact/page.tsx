import React from "react";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <section style={{ paddingTop: "6rem", paddingBottom: "5rem" }}>
      <div className="container px-3 px-md-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-7">
            <h2 className="mb-4 text-3xl sm:text-4xl tracking-tight font-extrabold text-center text-zinc-200">
              Contact Me
            </h2>
            <div className="p-4 p-sm-5 rounded-2xl border border-zinc-800 bg-black/50 backdrop-blur-sm">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
