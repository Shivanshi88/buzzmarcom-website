import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, Megaphone, PenSquare } from 'lucide-react';
import { Button } from '../../components/ui/button';

const services = [
  {
    title: 'Brand Strategy & Identity Development',
    short: 'Brand kis cheez ke liye khada hai, clear karo.',
    description:
      'Hum aapke brand ka core purpose, values aur personality define karke usko logo, colours, typography aur tone of voice me translate karte hain, taaki har touchpoint consistent lage.',
  },
  {
    title: 'Integrated Marketing Campaigns',
    short: 'Single, powerful idea across channels.',
    description:
      'Digital, print, OOH ya BTL — hum ek hi central idea se multi‑channel campaigns plan karte hain, taaki messaging everywhere ek jaisi aur memorable ho.',
  },
  {
    title: 'Content Creation & Copywriting',
    short: 'Words + visuals jo actually convert karein.',
    description:
      'Website, social media, ads, pitch decks ya brochures — hum aisa content banate hain jo complex ideas ko simple, engaging aur action‑oriented language me convert karta hai.',
  },
  {
    title: 'Digital Advertising & Social Media Management',
    short: 'Sahi audience, sahi message, sahi channel.',
    description:
      'Search, social, display, reels, shorts — hum full‑funnel campaigns plan, run aur optimise karte hain, saath hi aapki day‑to‑day social presence bhi manage kar sakte hain.',
  },
  {
    title: 'Brand Positioning & Audit',
    short: 'Market me aap ki exact jagah kya hai?',
    description:
      'Current communication, competitors aur customer perception ko dekhkar brand audit karte hain, fir positioning refine karte hain taaki aap clearly stand out karo.',
  },
];

const BrandingAdvertisingServices = () => {
  return (
    <section className="pt-28 pb-20 bg-gradient-to-b from-white via-amber-50/20 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-amber-600 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Services · Branding & Advertisement
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            Branding & Advertisement Services
          </h1>
          <p className="text-sm md:text-base text-gray-700 max-w-3xl">
            Strategy se le kar copy, design aur digital ads tak — hum aapko ek aisi brand story
            banane me help karte hain jo sahi logon tak पहुंचे, yaad rahe aur business results laaye.
          </p>
        </motion.div>

        {/* Intro highlight row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="grid gap-5 md:grid-cols-[1.3fr,1fr] mb-12"
        >
          <div className="rounded-2xl border border-amber-100 bg-white/95 p-5 shadow-sm space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">
              Brand & ads kis problem ko solve karte hain?
            </h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Logon ko clear pata chale ki aap kya karte ho — aur kiske liye.</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Right audience aapko discover kare, yaad rakhe aur trust kare.</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Marketing budgets se measurable leads, sales ya engagement aaye.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Kis ke liye best hai
            </h3>
            <p className="text-xs text-amber-900">
              Startups, MSMEs, NGOs aur established brands jo apna brand refresh karna chahte hain,
              ya naye products / campaigns ke through fresh positioning build karna chahte hain.
            </p>

            <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2 mt-3">
              <Megaphone className="w-4 h-4" />
              Kya unique hai
            </h3>
            <p className="text-xs text-amber-900">
              Hum copy, design, research aur compliance ko ek saath dekhte hain — taaki campaigns
              sirf creative hi nahi, brand‑safe aur on‑strategy bhi hon.
            </p>
          </div>
        </motion.div>

        {/* Services grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.15, duration: 0.5 },
            },
          }}
          className="grid gap-6 md:grid-cols-2"
        >
          {services.map((item) => (
            <motion.div
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 25, scale: 0.97 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.45 },
                },
              }}
              whileHover={{
                y: -6,
                boxShadow: '0 18px 40px rgba(251,191,36,0.25)',
              }}
              className="rounded-2xl border border-amber-100 bg-white/95 p-5 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-3 mb-2">
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100">
                  <PenSquare className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-amber-700 mt-0.5">{item.short}</p>
                </div>
              </div>
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 rounded-2xl border border-amber-100 bg-amber-50/60 px-5 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
        >
          <div>
            <p className="text-sm font-semibold text-amber-900">
              Brand / campaign soch rahe ho?
            </p>
            <p className="text-xs text-amber-900">
              Apna sector, audience aur goal batao — hum ek seed idea aur rough plan ke saath
              discovery call schedule karenge.
            </p>
          </div>
          <Button
            className="bg-amber-500 hover:bg-amber-600 text-gray-900 text-xs md:text-sm font-semibold px-5 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            onClick={() => {
              window.location.href = '/contact';
            }}
          >
            Plan a branding project
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandingAdvertisingServices;
