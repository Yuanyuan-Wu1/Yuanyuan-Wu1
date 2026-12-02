import { motion } from 'framer-motion';
import { Wrapper } from '../components';
import { getSectionAnimation } from '../animations';
import { principlesSection } from '../utils/portfolio';

/** Four short build principles, a quick read on working style. */
const Principles = () => {
  const { title, items } = principlesSection;

  return (
    <Wrapper id="principles" animate={false} className="!py-12 md:!py-16">
      <motion.div {...getSectionAnimation}>
        <h2 className="heading-secondary">{title}</h2>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map(({ heading, text }, i) => (
            <li key={heading} className="flex gap-4">
              <span className="font-mono text-accent">0{i + 1}</span>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-200">
                  {heading}
                </h3>
                <p className="text-sm mt-1">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </motion.div>
    </Wrapper>
  );
};

export default Principles;
