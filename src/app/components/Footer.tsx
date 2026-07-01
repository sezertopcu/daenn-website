"use client";

import Image from "next/image";
import { ExternalLink, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{
        backgroundImage: "url('/footer-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/80" />

      <div className="container-custom relative z-10 py-20">

        <div className="grid lg:grid-cols-3 gap-12">

          {/* Left */}

          <div>

            <Image
              src="/logo.webp"
              alt="DAENNN"
              width={180}
              height={180}
            />

            <p className="text-zinc-400 leading-8 mt-6">
              Independent High Elo League of Legends &
              Teamfight Tactics player.
              Professional boosting, coaching and account
              related services.
            </p>

          </div>

          {/* Center */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-zinc-400">

              <a href="#services">
                Services
              </a>

              <a href="#about">
                Why Choose Me
              </a>

              <a href="#reviews">
                Reviews
              </a>

              <a href="#contact">
                Contact
              </a>

            </div>

          </div>

          {/* Right */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Connect
            </h3>

            <div className="space-y-5">

              <a
                href="https://discord.gg/wRSvEKVJ8p"
                target="_blank"
                className="flex items-center gap-3 text-zinc-300 hover:text-violet-400 transition"
              >
                <MessageCircle size={22} />

                Discord
              </a>

              <a
                href="https://www.eldorado.gg/users/DAENNN/reviews"
                target="_blank"
                className="flex items-center gap-3 text-zinc-300 hover:text-violet-400 transition"
              >
                <ExternalLink size={22} />

                Eldorado Reviews
              </a>

            </div>

          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col lg:flex-row justify-between items-center gap-4">

          <p className="text-zinc-500 text-sm text-center lg:text-left">
            © {new Date().getFullYear()} DAENNN. All Rights Reserved.
          </p>

          <p className="text-zinc-500 text-sm text-center lg:text-right max-w-xl">
            Personal portfolio of DAENNN, showcasing high elo gaming services and experience.
          </p>

        </div>

      </div>

    </footer>
  );
}