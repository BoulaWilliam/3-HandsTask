import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="flex items-center  justify-center min-h-screen bg-gray-100 dark:bg-gray-900 px-4">
            <motion.div
                className="text-center"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <motion.h1
                    className="text-6xl md:text-8xl font-bold text-gray-800 dark:text-gray-100 mb-4"
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
                >
                    404
                </motion.h1>

                <motion.p
                    className="text-gray-600 dark:text-gray-300 mb-6 text-lg md:text-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                >
                    Oops! The page you are looking for does not exist.
                </motion.p>

                <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Link
                        to="/"
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
                    >
                        Go Back Home
                    </Link>
                </motion.div>
            </motion.div>
        </div>
    );
}
