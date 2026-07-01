"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const features = [
  {
    title: "Trusted Seller",
    image: "/trusted-badge.webp",
    description:
      "A professional profile focused on customer satisfaction and long-term trust.",
  },
  {
    title: "Secure Orders",
    image: "/secure-badge.webp",
    description:
      "Orders are handled safely with clear communication through Discord.",
  },
  {
    title: "Fast Delivery",
    image: "/fast-badge.webp",
    description:
      "Quick response times and efficient service from start to finish.",
  },
  {
    title: "Worldwide",
    image: "/worldwide-badge.webp",
    description:
      "Available for players from multiple regions around the world.",
  },
  {
    title: "24/7 Support",
    image: "/support-badge.webp",
    description:
      "Need help before or after your order? I'm available on Discord.",
  },
  {
    title: "High Elo Experience",
    image: "/high-elo-badge.webp",
    description:
      "Experienced in high level gameplay, coaching and competitive improvement.",
  },
];

export default function WhyChooseMe() {
  return (
    <section
      id="about"
      className="relative py-28"
      style={{
        backgroundImage: "url('/reviews-bg.webp')",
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
        >
          <p className="text-violet-400 uppercase tracking-[0.3em] text-center font-semibold">
            Why Choose Me
          </p>

          <h2 className="section-title gradient-text">
            Built Around Trust
          </h2>

          <p className="section-subtitle">
            Every order is handled with professionalism, transparency and
            reliable communication. My goal is to provide a smooth experience
            from the first message to the final result.
          </p>
        </motion.div>

        <div className="grid gap-8 mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              className="card p-8 text-center"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={90}
                height={90}
                className="mx-auto mb-6 glow"
              />

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-zinc-400 leading-7">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}