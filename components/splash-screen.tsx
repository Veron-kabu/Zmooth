"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function SplashScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center overflow-hidden relative">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hexagon-background.jpg"
          alt="Zmooth Wifi Background"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Logo and Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="text-center z-10 glass px-6 py-6 rounded-lg border border-brand-green/30 shadow-neon w-full max-w-sm mx-4 sm:max-w-md sm:mx-0"
      >
        <div className="flex justify-center mb-4">
          <div className="relative">
            <div className="flex items-center justify-center">
              <div className="bg-red-600 rounded-full w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center relative">
                <span className="text-2xl sm:text-4xl font-bold text-black absolute right-1">ZMO</span>
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-black ml-[-10px]">OTH</span>
            </div>
          </div>
        </div>
        <motion.h2
          className="text-xl sm:text-2xl font-bold text-brand-green mb-2"
          animate={{ textShadow: ["0 0 5px #39FF14", "0 0 15px #39FF14", "0 0 5px #39FF14"] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
        >
          Hello. Welcome to Zmooth Wifi.
        </motion.h2>
        <p className="mt-2 text-lg sm:text-xl text-white font-medium">Surf the internet at your own convenience.</p>
        <motion.p
          className="mt-4 text-yellow-300 font-semibold"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          Unmatched Network Reliability
        </motion.p>
      </motion.div>
    </div>
  )
}
