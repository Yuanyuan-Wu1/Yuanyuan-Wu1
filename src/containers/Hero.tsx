import { motion } from 'framer-motion';
import { Button, Wrapper } from '../components';
import useWindowWidth from '../hooks/use-window-width';
import { getBreakpointsWidth } from '../utils/helper';
import { heroSection } from '../utils/portfolio';
import { slideUp } from '../animations';

const Hero = () => {
  const {
    cta,
    ctas,
    chips,
    subtitle,
    title,
    tagline,
    description,
    specialText,
  } = heroSection;

  const windowWidth = useWindowWidth();
  const md = getBreakpointsWidth('md');
  const DEFAULT_ANIMATION_DELAY = windowWidth <= md ? 0.9 : 1.7;

  const getAnimationDelay = (i: number, increment = 0.15) =>
    DEFAULT_ANIMATION_DELAY + increment * i;

  return (
    <Wrapper
      id="hero"
      className="min-h-screen h-full flex flex-col justify-center gap-6 xs:gap-7 mt-12 xs:mt-0"
    >
      <motion.p
        variants={slideUp({ delay: getAnimationDelay(0) })}
        initial="hidden"
        animate="show"
        className="text-sm md:text-base text-accent font-mono"
      >
        {subtitle}
      </motion.p>

      <div className="text-4xl md:text-7xl font-bold tracking-tighter max-w-5xl">
        <motion.h1
          variants={slideUp({ delay: getAnimationDelay(1) })}
          initial="hidden"
          animate="show"
          className="text-slate-900 dark:text-slate-200 capitalize mb-2 leading-[1.1]"
        >
          {title}
        </motion.h1>
        <motion.h1
          variants={slideUp({ delay: getAnimationDelay(2) })}
          initial="hidden"
          animate="show"
          className="leading-[1.2]"
        >
          {tagline}
        </motion.h1>
      </div>

      <motion.p
        variants={slideUp({ delay: getAnimationDelay(3) })}
        initial="hidden"
        animate="show"
        className="max-w-xl text-base md:text-lg"
      >
        {description}
      </motion.p>

      <motion.p
        variants={slideUp({ delay: getAnimationDelay(4) })}
        initial="hidden"
        animate="show"
        className="text-xs md:text-sm font-mono text-accent"
      >
        {specialText}
      </motion.p>

      {chips && (
        <motion.ul
          variants={slideUp({ delay: getAnimationDelay(4.5) })}
          initial="hidden"
          animate="show"
          className="flex flex-wrap gap-2"
        >
          {chips.map((chip) => (
            <li
              key={chip}
              className="px-3 py-1 text-xs font-mono rounded-full border border-accent/40 text-accent"
            >
              {chip}
            </li>
          ))}
        </motion.ul>
      )}

      {ctas && (
        <motion.div
          variants={slideUp({ delay: getAnimationDelay(5) })}
          initial="hidden"
          animate="show"
          className="flex flex-wrap gap-4 mt-5 xs:mt-8"
        >
          {ctas.map(({ title: label, url, sameTab }) => (
            <Button key={label} size="lg" type="link" href={url} sameTab={sameTab}>
              {label}
            </Button>
          ))}
        </motion.div>
      )}

      {!ctas && cta && (
        <Button
          size="lg"
          type="link"
          variants={slideUp({ delay: getAnimationDelay(5) })}
          initial="hidden"
          animate="show"
          href={cta?.url ?? '#'}
          className={`mt-5 xs:mt-8 md:mt-10 ${
            cta.hideInDesktop ? 'md:hidden' : ''
          }`}
          sameTab={cta?.sameTab}
        >
          {cta.title}
        </Button>
      )}
    </Wrapper>
  );
};

export default Hero;
