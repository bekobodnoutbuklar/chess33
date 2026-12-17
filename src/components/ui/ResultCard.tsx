import { motion } from 'framer-motion';
import Button from './Button';
import { useLanguage } from '../../context/LanguageContext';

interface ResultCardProps {
  result: string;
  onCopy: () => void;
  onPickAgain: () => void;
  copied: boolean;
}

export function ResultCard({ result, onCopy, onPickAgain, copied }: ResultCardProps) {
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="rounded-3xl border border-border bg-card p-8 md:p-12 text-center shadow-[0_0_60px_rgba(0,0,0,0.10)] dark:shadow-[0_0_60px_rgba(0,0,0,0.4)]"
    >
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2"
      >
        {t('result')}
      </motion.h2>
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="relative inline-block mb-8"
      >
        <span className="text-4xl md:text-6xl font-bold text-foreground tracking-tight italic">
          {result}
        </span>
        <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-primary via-accent to-primary opacity-75 blur animate-spin" />
      </motion.div>
      <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
        <Button variant="outline" size="lg" onClick={onCopy}>
          {copied ? t('added') : t('copyResult')}
        </Button>
        <Button variant="primary" size="lg" onClick={onPickAgain}>
          {t('pickAgain')}
        </Button>
      </div>
    </motion.div>
  );
}

export default ResultCard;
