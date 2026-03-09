import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Users, FileCheck2, GraduationCap, ClipboardList } from 'lucide-react';
import { Button } from '../../components/ui/button';

const services = [
  {
    title: 'End-to-End Recruitment Services',
    short: 'Sourcing se onboarding tak full support.',
    description:
      'Hum job description se lekar sourcing, screening, interviews coordination aur final offer / onboarding tak pura hiring cycle manage karte hain, aapke industry aur role requirements ke according.',
  },
  {
    title: 'Temporary & Contract Staffing',
    short: 'Project, season ya short‑term needs ke liye flexible team.',
    description:
      'Short‑term projects, seasonal spikes ya specific duration ke liye qualified resources provide karte hain, taaki aap quickly scale up / down kar sako without long‑term commitments.',
  },
  {
    title: 'Payroll & Compliance Management',
    short: 'Salary, PF, ESI, taxes — hum handle karenge.',
    description:
      'Payroll processing, statutory deductions, challans aur labour law compliance hum manage karte hain, jisse aapka risk kam ho aur team ko time par accurate payment mile.',
  },
  {
    title: 'Training & Development Programs',
    short: 'Team ko upskill karo, attrition kam karo.',
    description:
      'Role‑specific training modules, soft skills, compliance aur process trainings design karke employees ko upskill karte hain, jisse productivity aur retention dono badhte hain.',
  },
  {
    title: 'HR Advisory & Policy Formulation',
    short: 'Strong HR systems, clear policies.',
    description:
      'HR policies, performance management, appraisal frameworks aur engagement initiatives design karte hain, jo aapki company culture aur growth stage ke hisaab se practical hon.',
  },
];

const ManpowerSupportServices = () => {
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
            Services · Manpower Support
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            Manpower Support Services
          </h1>
          <p className="text-sm md:text-base text-gray-700 max-w-3xl">
            Right log, right roles, right systems — recruitment, staffing, payroll, training aur HR
            advisory ek hi partner se, taaki aapka focus business par rahe.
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
              Manpower partner se kya expect kar sakte ho?
            </h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Jab chahiye tab quickly quality candidates milna.</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Payroll, documentation aur compliance ki tension kam ho jana.</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Training aur policies ke through team zyada stable aur productive banna.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2">
              <Users className="w-4 h-4" />
              Kin organisations ke liye
            </h3>
            <p className="text-xs text-amber-900">
              Fast‑growing startups, MSMEs, NGOs, field‑intensive projects aur enterprises jahan
              manpower volume zyada hai ya roles frequently change hote hain.
            </p>

            <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2 mt-3">
              <ClipboardList className="w-4 h-4" />
              Engagement models
            </h3>
            <p className="text-xs text-amber-900">
              One‑time hiring mandates, ongoing recruitment support, on‑roll / off‑roll staffing,
              payroll processing aur annual HR advisory retainers — mix and match as needed.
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
                  <GraduationCap className="w-4 h-4 text-amber-600" />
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
              Hiring / staffing / payroll ke liye partner chahiye?
            </p>
            <p className="text-xs text-amber-900">
              Roles, locations aur expected timeline share karo — hum ek customised manpower
              support plan ke saath revert karenge.
            </p>
          </div>
          <Button
            className="bg-amber-500 hover:bg-amber-600 text-gray-900 text-xs md:text-sm font-semibold px-5 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            onClick={() => {
              window.location.href = '/contact';
            }}
          >
            Discuss manpower needs
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ManpowerSupportServices;
