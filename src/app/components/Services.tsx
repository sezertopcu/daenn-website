"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const services = [
  {
    title: "League Boost",
    image: "/lol-boost.webp",
    desc: "Professional ranked boosting from Iron to Challenger.",
  },
  {
    title: "Coaching",
    image: "/coaching.webp",
    desc: "Live coaching, replay analysis and macro improvement.",
  },
  {
    title: "Placement Matches",
    image: "/placement.webp",
    desc: "Fast and reliable ranked placement services.",
  },
  {
    title: "TFT Boost",
    image: "/tft-boost.webp",
    desc: "Rank up quickly in Teamfight Tactics.",
  },
  {
    title: "Account Services",
    image: "/account-trading.webp",
    desc: "Account-related services and guidance.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-28"
      style={{
        backgroundImage: "url('/why-choose-me-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/70" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-center font-semibold uppercase tracking-[0.25em] text-violet-400">
            Services
          </p>

          <h2 className="section-title gradient-text">
            Premium Gaming Services
          </h2>

          <p className="section-subtitle">
            Every service is handled professionally with fast communication
            through Discord. Public reputation and customer feedback can be
            viewed on my Eldorado profile.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              className="card overflow-hidden"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-500 hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h3 className="mb-3 text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="leading-7 text-zinc-400">
                  {service.desc}
                </p>

                <a
                  href="https://discord.gg/wRSvEKVJ8p"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-btn mt-6 inline-flex items-center gap-2"
                >
                  <MessageCircle size={18} />
                  Ask on Discord
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}