"use client";

import { motion } from "framer-motion";
import {
  Search,
  MessageCircle,
  ClipboardCheck,
  Rocket,
  Star,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "View My Reviews",
    description:
      "Visit my Eldorado profile to see customer feedback and reputation.",
  },
  {
    icon: MessageCircle,
    title: "Contact Me",
    description:
      "Join my Discord server and tell me what service you need.",
  },
  {
    icon: ClipboardCheck,
    title: "Discuss Your Request",
    description:
      "We'll talk about your goals, region, schedule and any special requests.",
  },
  {
    icon: Rocket,
    title: "Service Begins",
    description:
      "Once everything is confirmed, your service starts immediately.",
  },
  {
    icon: Star,
    title: "Completed",
    description:
      "Enjoy your results and share your experience through Eldorado reviews.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-visible py-28">
      <div className="container-custom">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-center font-semibold uppercase tracking-[0.3em] text-violet-400">
            Process
          </p>

          <h2 className="section-title gradient-text">
            How It Works
          </h2>

          <p className="section-subtitle">
            Everything is simple, transparent and fast.
          </p>
        </motion.div>

        <div className="relative mx-auto mt-20 max-w-5xl overflow-visible">

          <div className="absolute left-1/2 top-0 bottom-0 hidden w-[2px] -translate-x-1/2 bg-violet-700 md:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative mb-16 flex items-center overflow-visible ${
                  index % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden w-1/2 md:flex justify-center" />

                <div className="absolute left-1/2 z-30 hidden -translate-x-1/2 md:flex">
                  <div
                    className="
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-full
                      border-4
                      border-[#050508]
                      bg-violet-600
                      shadow-[0_0_35px_rgba(139,92,246,.55)]
                      transition-all
                      duration-300
                      hover:scale-110
                      hover:shadow-[0_0_60px_rgba(139,92,246,.95)]
                    "
                  >
                    <Icon size={28} />
                  </div>
                </div>

                <div className="w-full md:w-1/2">
                  <div className="card p-8">
                    <div className="mb-5 flex items-center gap-4">

                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-violet-600 md:hidden">
                        <Icon size={26} />
                      </div>

                      <span className="text-lg font-black text-violet-400">
                        STEP {index + 1}
                      </span>

                    </div>

                    <h3 className="mb-4 text-3xl font-bold">
                      {step.title}
                    </h3>

                    <p className="leading-8 text-zinc-400">
                      {step.description}
                    </p>

                  </div>
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}