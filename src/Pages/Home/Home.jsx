import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import bg from '../../assets/bg.jpg';
import Loading from '../../Components/Loading/Loading'; 

export default function Home() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2000); // 2 seconds
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return <Loading />; 
    }

    return (
        <div
            className="min-h-screen flex flex-col justify-center items-center px-4 text-center relative overflow-hidden"
            style={{ backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>

            {/* Hero Container */}
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 max-w-3xl"
            >
                {/* Title */}
                <motion.h1
                    className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 120, duration: 0.6 }}
                >
                    Welcome to the App
                </motion.h1>

                {/* Description */}
                <motion.p
                    className="text-white text-lg md:text-xl mb-8 drop-shadow-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    Explore our modern React application with TailwindCSS and Framer Motion animations.
                    Smooth interactions, responsive design, and a clean UI await you.
                </motion.p>

                {/* Get Started Button */}
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Link
                        to="/users"
                        className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-300"
                    >
                        Get Started
                    </Link>
                </motion.div>
            </motion.div>
        </div>
    );
}
