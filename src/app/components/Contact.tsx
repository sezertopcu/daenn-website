"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden"
      style={{
        backgroundImage: "url('/contact-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/75" />

      <div className="container-custom relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <Image
            src="/logo.webp"
            alt="DAENNN"
            width={180}
            height={180}
            className="mx-auto mb-8 glow"
          />

          <p className="uppercase tracking-[0.3em] text-violet-400 font-semibold">
            Contact
          </p>

          <h2 className="section-title gradient-text">
            Let's Work Together
          </h2>

          <p className="section-subtitle">
            Ready to improve your rank or discuss your goals?
            Contact me anytime through Discord or check my
            public Eldorado profile.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mt-20">

          <motion.a
            href="https://discord.gg/wRSvEKVJ8p"
            target="_blank"
            whileHover={{ y: -8 }}
            className="card p-10 text-center"
          >

            <MessageCircle
              size={64}
              className="mx-auto mb-8 text-violet-400"
            />

            <h3 className="text-3xl font-bold mb-4">
              Join Discord
            </h3>

            <p className="text-zinc-400 leading-8 mb-8">
              Ask questions, discuss your request and
              communicate directly before getting started.
            </p>

            <span className="primary-btn inline-flex">
              Open Discord
            </span>

          </motion.a>

          <motion.a
            href="https://www.eldorado.gg/users/DAENNN/reviews"
            target="_blank"
            whileHover={{ y: -8 }}
            className="card p-10 text-center"
          >

            <ExternalLink
              size={64}
              className="mx-auto mb-8 text-yellow-400"
            />

            <h3 className="text-3xl font-bold mb-4">
              Eldorado Reviews
            </h3>

            <p className="text-zinc-400 leading-8 mb-8">
              View my public reputation, customer feedback
              and completed transactions on Eldorado.
            </p>

            <span className="primary-btn inline-flex">
              View Reviews
            </span>

          </motion.a>

        </div>

        <motion.div
          initial={{ opacity:0 }}
          whileInView={{ opacity:1 }}
          viewport={{ once:true }}
          className="mt-20 card p-10 text-center"
        >

          <h3 className="text-4xl font-black mb-6 gradient-text">
            Professional High Elo Services
          </h3>

          <p className="text-zinc-400 max-w-3xl mx-auto leading-8">
            This website is a personal portfolio showcasing my
            League of Legends and Teamfight Tactics services.
            It is not affiliated with or operated by Eldorado.
            Orders and reputation are handled through my
            public Eldorado profile.
          </p>

        </motion.div>

      </div>
    </section>
  );
}