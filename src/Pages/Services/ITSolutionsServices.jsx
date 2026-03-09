import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Laptop, ShieldCheck, Cloud, Cpu } from 'lucide-react';
import { Button } from '../../components/ui/button';

const services = [
  {
    title: 'Custom Software Development',
    short: 'Aapke process ke hisaab se software, ulta nahi.',
    description:
      'Hum bespoke web / desktop applications design aur build karte hain jo aapke existing workflows ke saath fit baithein, scalable hon aur future integrations ko support karein.',
  },
  {
    title: 'Website & Mobile App Development',
    short: 'Fast, clean aur conversion‑focused digital presence.',
    description:
      'High‑performance websites aur mobile apps banate hain jo UX, speed, SEO aur brand design ko balance karte hain, taaki users ko smooth experience mile across devices.',
  },
  {
    title: 'Cybersecurity Solutions',
    short: 'Data secure, systems protected.',
    description:
      'Vulnerabilities assess karke firewalls, access controls, threat detection aur encryption implement karte hain, taaki aapka critical data aur infra attacks se safe rahe.',
  },
  {
    title: 'Cloud Services & Management',
    short: 'Cloud pe shift, bina chaos ke.',
    description:
      'AWS, Azure, Google Cloud jaise platforms par migration, optimisation aur ongoing management provide karte hain — cost, performance aur reliability ka balance rakhte hue.',
  },
  {
    title: 'IT Infrastructure Support & Maintenance',
    short: 'Roz‑roz ke IT issues hum handle karenge.',
    description:
      'Servers, networks, hardware aur software ka proactive monitoring, patching aur support handle karte hain, taaki downtime kam ho aur team ka kaam smoothly chale.',
  },
];

const ITSolutionsServices = () => {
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
            Services · IT Solutions
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            IT Solutions & Services
          </h1>
          <p className="text-sm md:text-base text-gray-700 max-w-3xl">
            Technology ko business ke hisaab se design karna — custom software, apps, security,
            cloud aur day‑to‑day IT support, sab ek hi partner se.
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
              IT partner se kya expectation honi chahiye?
            </h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Tech jo aapke business ko simple banaye, complicated nahi.</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Security aur reliability ki tension aapke sar se utar jaye.</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5" />
                <span>Scale karte waqt infra aur tools bottleneck na banein.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2">
              <Laptop className="w-4 h-4" />
              Kis type ke clients
            </h3>
            <p className="text-xs text-amber-900">
              Service businesses, tech‑enabled MSMEs, NGOs, institutions aur growing startups jinko
              reliable tech backbone chahiye without in‑house large IT team.
            </p>

            <h3 className="text-sm font-semibold text-amber-900 flex items-center gap-2 mt-3">
              <ShieldCheck className="w-4 h-4" />
              Focus areas
            </h3>
            <p className="text-xs text-amber-900">
              Stability, security, scalability — flashy tech se zyada, hum ensure karte hain ki
              day‑to‑day operations smooth rahen aur future expansion easy ho.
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
                  <Cpu className="w-4 h-4 text-amber-600" />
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
              IT infra / product idea discuss karna hai?
            </p>
            <p className="text-xs text-amber-900">
              Current stack, pain points aur goals share karo — hum ek high‑level tech approach
              aur effort estimate ke saath revert karenge.
            </p>
          </div>
          <Button
            className="bg-amber-500 hover:bg-amber-600 text-gray-900 text-xs md:text-sm font-semibold px-5 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            onClick={() => {
              window.location.href = '/contact';
            }}
          >
            Talk to our tech team
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ITSolutionsServices;
