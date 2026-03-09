import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Briefcase, TrendingUp, Target } from 'lucide-react';
import { Button } from '../../components/ui/button';

const services = [
  {
    title: 'Strategic Business Planning',
    short: 'Clear long‑term direction + practical roadmap.',
    description:
      'We help you define long‑term goals and convert them into realistic, phased plans covering markets, offerings, capabilities and investments so that everyone in the organisation is aligned.',
  },
  {
    title: 'Operational Efficiency & Process Optimization',
    short: 'Kam cost, zyada output.',
    description:
      'Current workflows, SOPs and hand‑offs ko map karke bottlenecks identify karte hain, fir lean, efficient processes design karte hain jo cost kam karein aur productivity badhayein.',
  },
  {
    title: 'Go‑to‑Market (GTM) Strategy',
    short: 'Launch ko structured bana do.',
    description:
      'New product ya new market ke liye positioning, pricing, channels, partnerships aur campaigns ka structured GTM plan banate hain jisse launch scatter nahi, focused ho.',
  },
  {
    title: 'Financial Advisory & Management',
    short: 'Numbers ko business language me samjhao.',
    description:
      'Budgeting, forecasting, unit economics, cash‑flow aur cost control par clarity dete hain taaki growth ke saath‑saath profitability bhi stable rahe.',
  },
  {
    title: 'Change Management & Organisational Growth',
    short: 'Scale karte waqt chaos kam rakho.',
    description:
      'Jab aap scale, restructure ya new tech adopt kar rahe hote hain, hum change plan, communication aur training design karke disruption ko minimum rakhte hain.',
  },
];

const BusinessConsultancyServices = () => {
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
            Services · Business Consultancy
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            Business Consultancy Services
          </h1>
          <p className="text-sm md:text-base text-gray-700 max-w-3xl">
            Strategy, operations, finance aur change management — sab ko ek saath dekhkar hum aapko
            practical, implementable business solutions dete hain, sirf PPT slides nahi.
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
              Kab aapko consultancy partner ki zaroorat hoti hai?
            </h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Jab aap grow karna chahte ho, par clear roadmap nahi hai.</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Revenue badh raha hai, lekin profit ya processes control me nahi hain.</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>New business line, geography ya product launch plan ho raha hai.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Kis type ke businesses ke liye
            </h3>
            <p className="text-xs text-amber-900">
              MSMEs, growing startups, family businesses, NGOs / foundations jinko structured
              planning aur execution support chahiye without hiring a full‑time strategy team.
            </p>

            <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2 mt-3">
              <TrendingUp className="w-4 h-4" />
              Humara style
            </h3>
            <p className="text-xs text-amber-900">
              Heavy frameworks se zyada, hum aapke numbers, team aur ground reality ke basis par
              simple, actionable plans banate hain jo actually implement ho sakte hain.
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
              Strategy / process / profitability par baat karni hai?
            </p>
            <p className="text-xs text-amber-900">
              Apna current stage, challenges aur goals share karo — hum ek short discovery call
              schedule karenge.
            </p>
          </div>
          <Button
            className="bg-amber-500 hover:bg-amber-600 text-gray-900 text-xs md:text-sm font-semibold px-5 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            onClick={() => {
              window.location.href = '/contact';
            }}
          >
            Book a consultancy call
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default BusinessConsultancyServices;
