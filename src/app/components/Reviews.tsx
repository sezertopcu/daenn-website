"use client";

import { motion } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";

const reviews = [
  {
    name: "Michael",
    service: "League Boost",
    review:
      "Very professional and fast. Excellent communication throughout the entire process.",
    rating: 5,
  },
  {
    name: "Alex",
    service: "Coaching",
    review:
      "Learned a lot in a single session. Great macro explanations and gameplay tips.",
    rating: 5,
  },
  {
    name: "Daniel",
    service: "TFT Boost",
    review:
      "Fast service, friendly communication and exactly what I expected.",
    rating: 5,
  },
  {
    name: "Chris",
    service: "Placement Matches",
    review:
      "Everything was completed on time. Highly recommended.",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="relative py-28"
      style={{
        backgroundImage: "url('/reviews-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/70" />

      <div className="container-custom relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-center uppercase tracking-[0.3em] text-violet-400 font-semibold">
            Testimonials
          </p>

          <h2 className="section-title gradient-text">
            Customer Reviews
          </h2>

          <p className="section-subtitle">
            Customer satisfaction is my highest priority.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mt-16">

          {reviews.map((item, index) => (

            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
              className="card p-8"
            >

              <div className="flex mb-5">

                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    fill="#f5c542"
                    color="#f5c542"
                  />
                ))}

              </div>

              <p className="text-zinc-300 leading-8 italic">
                "{item.review}"
              </p>

              <div className="mt-8">

                <h4 className="font-bold text-xl">
                  {item.name}
                </h4>

                <span className="text-violet-400">
                  {item.service}
                </span>

              </div>

            </motion.div>

          ))}

        </div>

        <div className="flex justify-center mt-16">

          <a
            href="https://www.eldorado.gg/users/DAENNN/reviews"
            target="_blank"
            className="primary-btn inline-flex items-center gap-3"
          >
            View My Eldorado Reviews

            <ExternalLink size={18} />
          </a>

        </div>

      </div>
    </section>
  );
}