import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface FooterProps {
  config?: Record<string, string>;
}

const Footer: React.FC<FooterProps> = ({ config }) => {
  const currentYear = new Date().getFullYear();
  const createdBy = config?.footer_created_by || 'S.I.Tharun Krishna | S.Mirttul | Vaanmathi';
  const footerText = config?.footer_text || 'Building Excellence Through Fitness';

  return (
    <footer className="relative bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent border-t border-white/5 py-12 mt-24">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center text-center space-y-6"
        >
          {/* Creators Section */}
          <div className="space-y-3">
            <motion.div
              className="flex items-center justify-center gap-2 text-emerald-400 text-[10px] font-black uppercase tracking-[0.4em]"
              whileHover={{ scale: 1.05 }}
            >
              <Heart size={14} className="fill-current" />
              <span>Created By</span>
            </motion.div>
            
            <h3 className="text-lg md:text-xl font-black uppercase tracking-tight text-white">
              {createdBy}
            </h3>
          </div>

          {/* Divider */}
          <motion.div
            className="w-16 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          />

          {/* Copyright */}
          <motion.p
            className="text-[9px] uppercase tracking-widest text-slate-500 font-black"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            © {currentYear} All Rights Reserved
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
