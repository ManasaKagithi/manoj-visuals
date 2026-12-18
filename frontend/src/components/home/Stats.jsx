import { motion } from 'framer-motion';
import AnimatedCounter from '../ui/AnimatedCounter';

const stats = [
  { end: 120, suffix: '+', label: 'Total Projects' },
  { end: 85, suffix: '+', label: 'Happy Clients' },
  { end: 8, suffix: '', label: 'Years of Experience' },
];

const Stats = () => (
  <section className="py-20">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="glass rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-8 p-10 text-center">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
            <p className="text-5xl font-extrabold text-accent-blue mb-2"><AnimatedCounter end={s.end} suffix={s.suffix} /></p>
            <p className="text-gray-400 uppercase tracking-wider text-sm">{s.label}</p>
          </motion.div>
        ))}
      </div>
      <p className="text-center text-xs text-gray-600 mt-4">Placeholder figures — editable via admin dashboard.</p>
    </div>
  </section>
);
export default Stats;