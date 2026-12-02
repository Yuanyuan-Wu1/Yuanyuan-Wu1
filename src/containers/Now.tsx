import { motion } from 'framer-motion';
import { Wrapper } from '../components';
import { getSectionAnimation } from '../animations';
import { nowSection } from '../utils/portfolio';

/** Compact "what I'm working on right now" board. */
const Now = () => {
  const { title, updated, items } = nowSection;

  return (
    <Wrapper id="now" animate={false} className="!py-12 md:!py-16">
      <motion.div {...getSectionAnimation}>
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="heading-secondary !mb-0">{title}</h2>
          <span className="text-xs font-mono text-accent">
            Last updated: {updated}
          </span>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {items.map(({ label, status, text }) => (
            <li
              key={label}
              className="rounded-xl border border-gray-200 dark:border-gray-700 p-5"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-sm text-accent">{label}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent">
                  {status}
                </span>
              </div>
              <p className="text-sm">{text}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </Wrapper>
  );
};

export default Now;
