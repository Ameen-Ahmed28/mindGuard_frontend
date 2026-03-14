/**
 * Pendulum Component - Animated pendulum for visual appeal.
 * 
 * Based on Kaif UI Pendulum component.
 * Requires framer-motion for animations.
 */

import React from 'react';
import { motion } from 'framer-motion';

const Pendulum = ({ className = '' }) => {
  return (
    <div
      className={`w-full h-full flex items-start justify-center overflow-hidden ${className}`}
    >
      <div className="relative flex flex-col items-center justify-center">
        {/* Pendulum */}
        <motion.div
          className="pendulum flex flex-col items-center justify-center"
          style={{
            transformOrigin: '50% 0%',
          }}
          animate={{
            rotate: [60, -60, 60],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: [0.6, 0, 0.4, 1],
          }}
        >
          {/* Stick */}
          <div className="w-[1px] h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] bg-white"></div>

          {/* Ball */}
          <motion.div
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-white"
            style={{
              boxShadow: 'inset 0 0 80px white, 0 0 30px white',
            }}
            animate={{
              boxShadow: [
                'inset 0 0 50px white, 0 0 20px white',
                'inset 0 0 80px white, 0 0 30px white',
              ],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
              ease: [0.6, 0, 0.4, 1],
            }}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Pendulum;
