import React from 'react';
import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 dark:bg-gray-900">
      {/* Rotating Gradient Icon */}
      <motion.div
        className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-amber-400 flex items-center justify-center text-white text-xl font-bold shadow-lg"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
      >
        3H
      </motion.div>

      {/* Bouncing Loading Text */}
      <motion.p
        className="mt-6 text-gray-900 dark:text-gray-100 text-lg font-semibold"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
      >
        Loading 3-Hands...
      </motion.p>
    </div>
  );
}
