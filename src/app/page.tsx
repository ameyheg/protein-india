"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Activity, Calculator, Utensils, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const FADE_UP_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: "spring" } },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative px-4 py-20 sm:px-6 lg:px-8 lg:py-32 overflow-hidden bg-gradient-to-b from-sidebar to-background">
        <motion.div
          initial="hidden"
          animate="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="container mx-auto max-w-5xl text-center z-10 relative"
        >
          <motion.div variants={FADE_UP_ANIMATION_VARIANTS as any}>
            <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-6 border border-accent/20">
              A Public Health Initiative
            </span>
          </motion.div>
          <motion.h1
            variants={FADE_UP_ANIMATION_VARIANTS as any}
            className="text-4xl form-bold tracking-tight text-foreground sm:text-6xl mb-6 font-extrabold"
          >
            India Is Starving — <br className="hidden sm:block" />
            <span className="text-primary">Not for Food, But for Protein.</span>
          </motion.h1>
          <motion.p
            variants={FADE_UP_ANIMATION_VARIANTS as any}
            className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl mx-auto"
          >
            Over 73% of Indian diets are protein-deficient. Discover your personal protein gap, debunk cultural myths, and learn how to hit your daily goals using everyday Indian foods.
          </motion.p>
          <motion.div
            variants={FADE_UP_ANIMATION_VARIANTS as any}
            className="mt-10 flex items-center justify-center gap-x-6"
          >
            <Button size="lg" className="rounded-full text-base font-semibold px-8 py-6 shadow-xl shadow-primary/20 text-primary-foreground" asChild>
              <Link href="/calculator">
                Take the Protein Deficit Quiz
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full text-base font-semibold px-8 py-6 bg-background" asChild>
              <Link href="/food-guide">Explore Food Guide</Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Background decorative elements */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-10 dark:opacity-5 mix-blend-multiply"></div>
      </section>

      {/* DID YOU KNOW TICKER */}
      <section className="bg-primary text-primary-foreground py-4 overflow-hidden shadow-inner">
        <div className="flex whitespace-nowrap overflow-hidden">
          <motion.div
            className="flex space-x-12 px-6 items-center text-sm md:text-base font-medium"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          >
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex space-x-12 items-center">
                <span>⚠️ 73% of Indians are protein deficient</span>
                <span className="opacity-50">•</span>
                <span>📉 Average intake is just 47g/day vs recommended 0.8-1g/kg</span>
                <span className="opacity-50">•</span>
                <span>🥣 Dal-Chawal alone isn't a complete protein source</span>
                <span className="opacity-50">•</span>
                <span>💪 Protein prevents muscle wasting and fatigue</span>
                <span className="opacity-50">•</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3-STEP VALUE PROP */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Your Path to Protein Sufficiency</h2>
            <p className="mt-4 text-lg text-muted-foreground">It's easier than you think to hit your protein goals with Indian food.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Activity,
                title: "1. Learn the Science",
                description: "Understand why carb-heavy Indian diets cause hidden hunger. Learn the difference between complete and incomplete proteins.",
                link: "/crisis",
                linkText: "Read the Data",
              },
              {
                icon: Calculator,
                title: "2. Calculate Your Gap",
                description: "Use our India-specific calculator to find your exact daily requirement based on age, weight, and lifestyle.",
                link: "/calculator",
                linkText: "Calculate Now",
              },
              {
                icon: Utensils,
                title: "3. Fix Your Diet",
                description: "Discover budget-friendly, culturally relevant protein sources (veg, non-veg, and vegan) tailored to your region.",
                link: "/food-guide",
                linkText: "View the Guide",
              }
            ].map((feature, idx) => (
              <div key={idx} className="relative group bg-card border rounded-2xl p-8 shadow-sm hover:shadow-md transition-all">
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground mb-6">{feature.description}</p>
                <Link href={feature.link} className="text-primary font-medium inline-flex items-center hover:underline">
                  {feature.linkText} <ArrowRight className="ml-1 flex-shrink-0 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO PLACEHOLDER */}
      <section className="py-20 bg-muted border-y">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-10">Why India Needs to Wake Up to Protein</h2>
          <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-muted relative">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/D7t6eqs7TsE?si=D7t6eqs7TsE"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen>
            </iframe>
          </div>
        </div>
      </section>



    </div>
  );
}
