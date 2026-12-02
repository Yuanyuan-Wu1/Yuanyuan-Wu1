import { motion } from 'framer-motion';
import { Wrapper } from '../components';
import { getSectionAnimation } from '../animations';
import { exploreSection } from '../utils/portfolio';

/** Intent-based entry points: jump straight to what each visitor cares about. */
const Explore = () => {
  const { title, items } = exploreSection;

  return (
    <Wrapper id="explore" animate={false} className="!py-12 md:!py-16">
      <motion.div {...getSectionAnimation}>
        <h2 className="heading-secondary">{title}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map(({ label, target, url, external }) => (
            <li key={label}>
              <a
                href={url}
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="block rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-accent hover:text-accent duration-150"
              >
                <span className="block text-sm">{label}</span>
                <span className="block font-mono text-accent mt-1">
                  {target} →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </Wrapper>
  );
};

export default Explore;
