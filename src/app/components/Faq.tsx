"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faq = [
  {
    question: "Is my account safe?",
    answer:
      "Yes. Your account security and privacy are always my top priorities. Every service is performed carefully with clear communication.",
  },
  {
    question: "How fast is the delivery?",
    answer:
      "Delivery time depends on the requested service, current queue and target rank. I'll always provide an estimated completion time before we begin.",
  },
  {
    question: "Which servers do you support?",
    answer:
      "I currently provide services for multiple regions. Contact me on Discord to discuss your server.",
  },
  {
    question: "Can I contact you before ordering?",
    answer:
      "Absolutely. Feel free to join my Discord server if you have any questions before using my services.",
  },
  {
    question: "How do I start?",
    answer:
      "Visit my Eldorado reviews page, then join my Discord server. We'll discuss your request before getting started.",
  },
  {
    question: "Why choose your services?",
    answer:
      "Professional communication, high elo experience, fast response times and a strong focus on customer satisfaction.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-28">

      <div className="container-custom">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <p className="text-center uppercase tracking-[0.3em] text-violet-400 font-semibold">
            FAQ
          </p>

          <h2 className="section-title gradient-text">
            Frequently Asked Questions
          </h2>

          <p className="section-subtitle">
            Everything you need to know before contacting me.
          </p>

        </motion.div>

        <div className="max-w-4xl mx-auto mt-16 space-y-5">

          {faq.map((item, index) => {

            const isOpen = open === index;

            return (

              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card overflow-hidden"
              >

                <button
                  onClick={() =>
                    setOpen(isOpen ? null : index)
                  }
                  className="w-full flex items-center justify-between p-6 text-left"
                >

                  <h3 className="font-bold text-xl">
                    {item.question}
                  </h3>

                  <ChevronDown
                    className={`transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />

                </button>

                <AnimatePresence>

                  {isOpen && (

                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: .25 }}
                    >

                      <div className="px-6 pb-6 text-zinc-400 leading-8">

                        {item.answer}

                      </div>

                    </motion.div>

                  )}

                </AnimatePresence>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}