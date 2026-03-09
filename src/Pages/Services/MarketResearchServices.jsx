import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, BarChart3, Target, Tag } from 'lucide-react';
import { Button } from '../../components/ui/button';

const services = [
  {
    title: 'Market Feasibility Studies',
    short: 'Launch se pehle risk kam karo.',
    description:
      'Naye product, service ya business concept ki viability analyse karte hain — demand, market size, adoption barriers aur potential profitability dekh kar, taaki investment decision data‑driven ho.',
  },
  {
    title: 'Competitor Intelligence & Benchmarking',
    short: 'Competition ko clearly map karo.',
    description:
      'Hum competitors ke strengths, weaknesses, pricing, channels aur positioning ko map karke bataate hain ki aapki jagah market me kahaan ban sakti hai aur kaunse gaps aap fill kar sakte ho.',
  },
  {
    title: 'Consumer Behavior & Segmentation',
    short: 'Sahi audience pe focus.',
    description:
      'Demographics, psychographics aur buying behaviour ke basis par audience segments banate hain, jisse high‑potential customer groups pe focused marketing aur product decisions liye ja sake.',
  },
  {
    title: 'Pricing & Demand Analysis',
    short: 'Price jo market ko bhi pasand aaye, business ko bhi.',
    description:
      'Customer willingness‑to‑pay, price sensitivity aur competitor pricing ko analyse karke optimal price bands suggest karte hain jo volume aur margin ka balance rakhen.',
  },
  {
    title: 'Brand Perception Tracking',
    short: 'Brand ko log kaise dekh rahe hain?',
    description:
      'Time ke saath brand awareness, consideration, loyalty aur reputation track karte hain, aur competitors ke comparison me aapki exact position dikhate hain.',
  },
];

const MarketResearchServices = () => {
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
            Services · Market Research
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            Market Research Services
          </h1>
          <p className="text-sm md:text-base text-gray-700 max-w-3xl">
            Hum aapko market size, demand, competition aur customer behaviour ka clear picture
            dete hain — taaki aapke product, pricing aur GTM decisions guess work nahi, data pe
            based hon.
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
              Market research se aapko kya fayda?
            </h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Naye market / product launch ke risk ko pehle hi quantify karna.</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Marketing spends ko sahi audience aur sahi channels par focus karna.</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Board, investors ya management ke liye solid data‑backed story banana.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Typical use‑cases
            </h3>
            <p className="text-xs text-amber-900">
              New launch, category expansion, pricing revamp, geography expansion, investor decks,
              pitch preparation, GTM refresh — sab ke liye structured inputs.
            </p>

            <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2 mt-3">
              <Tag className="w-4 h-4" />
              For whom
            </h3>
            <p className="text-xs text-amber-900">
              Founders, marketing teams, product teams, strategy / CXO office aur investors jo
              apne decisions ko ground reality se validate karna chahte hain.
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
                  <Target className="w-4 h-4 text-amber-600" />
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
              Market research project plan kar rahe ho?
            </p>
            <p className="text-xs text-amber-900">
              Hume apna sector, product stage aur key questions batao — hum ek practical research
              design aur timeline suggest karenge.
            </p>
          </div>
          <Button
            className="bg-amber-500 hover:bg-amber-600 text-gray-900 text-xs md:text-sm font-semibold px-5 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            onClick={() => {
              window.location.href = '/contact';
            }}
          >
            Discuss a market study
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default MarketResearchServices;
