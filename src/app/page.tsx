"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Services from "./components/Services";
import WhyChooseMe from "./components/WhyChooseMe";
import HowItWorks from "./components/HowItWorks";
import Reviews from "./components/Reviews";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* ================= NAVBAR ================= */}

      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="container-custom flex h-20 items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-icon.webp"
              alt="DAENNN"
              width={46}
              height={46}
            />

            <div>
              <h1 className="text-xl font-black">DAENNN</h1>
              <p className="text-xs text-zinc-400">
                Independent High Elo Player
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </nav>

          <a
            href="https://discord.gg/wRSvEKVJ8p"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-btn hidden lg:flex"
          >
            Join Discord
          </a>
        </div>
      </header>

      {/* ================= HERO ================= */}

      <section className="relative flex min-h-screen items-center overflow-hidden">
        <Image
          src="/hero.webp"
          alt="Hero"
          fill
          priority
          className="object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#050508] via-[#050508e0] to-transparent" />

        <div className="container-custom relative z-10 grid gap-14 pt-28 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-violet-300">
              Independent High Elo Player
            </span>

            <h2 className="gradient-text mt-8 text-5xl font-black leading-tight lg:text-7xl">
              League of Legends
              <br />
              & TFT Services
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-300">
              Professional boosting, coaching, placement matches and account
              services. Reputation can be verified through my public Eldorado
              profile.
            </p>

            <div className="mt-10 flex flex-col gap-5 sm:flex-row">
              <a
                href="https://www.eldorado.gg/users/DAENNN/reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn text-center"
              >
                View My Eldorado Reviews
              </a>

              <a
                href="https://discord.gg/wRSvEKVJ8p"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn text-center"
              >
                Join Discord
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hidden justify-center lg:flex"
          >
            <Image
              src="/logo.webp"
              alt="DAENNN"
              width={620}
              height={620}
              className="float glow"
            />
          </motion.div>
        </div>
      </section>

      {/* ================= SAFE TRADING ================= */}

      <section className="py-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl border border-violet-500/20 p-8 text-center"
          >
            <div className="mb-4 text-4xl">🛡️</div>

            <h3 className="mb-4 text-3xl font-black gradient-text">
              Safe Trading Policy
            </h3>

            <p className="mx-auto max-w-3xl text-zinc-300 leading-8">
              For the safety of both parties, every order and payment is
              completed exclusively through my official Eldorado profile.
              Please do not request or offer private deals outside Eldorado.
            </p>

            <a
              href="https://www.eldorado.gg/users/DAENNN/reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="primary-btn mt-8 inline-flex"
            >
              Open My Eldorado Profile
            </a>
          </motion.div>
        </div>
      </section>

      {/* ================= COMPONENTS ================= */}

      <Services />

      <WhyChooseMe />

      <HowItWorks />

      <Reviews />

      <Faq />

      <Contact />

      <Footer />
    </>
  );
}