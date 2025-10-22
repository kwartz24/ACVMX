import React from "react";
import { motion } from "framer-motion";
import { Smartphone, QrCode } from "lucide-react";
import appleBadge from "@/assets/apple-store-badge.png"; 
import googleBadge from "@/assets/google-play-badge.png"; 
import qrAppStore from "@/assets/qr-appstore.png"; 
import qrPlayStore from "@/assets/qr-playstore.png"; 

export default function QRDownloadSection() {
  return (
    <section className="mt-20 py-16 bg-gradient-to-b from-neutral-100 to-white dark:from-neutral-900 dark:to-neutral-950 rounded-3xl shadow-inner">
      <div className="max-w-5xl mx-auto text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3 text-emerald-700 dark:text-emerald-400">
            Get the ACVMX Mobile App
          </h2>
          <p className="text-neutral-600 dark:text-neutral-300 max-w-2xl mx-auto mb-10">
            Record coffee machine issues instantly and track ticket resolutions on the go.
            Download the app for iOS or Android to stay connected anywhere.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 justify-center items-center">
          {/* Apple Store */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-md p-4">
              <img
                src={qrAppStore}
                alt="QR Code for Apple App Store"
                className="w-40 h-40 mx-auto"
              />
            </div>
            <a
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 mt-2"
            >
              <img src={appleBadge} alt="Download on App Store" className="h-12" />
            </a>
          </motion.div>

          {/* Google Play */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-md p-4">
              <img
                src={qrPlayStore}
                alt="QR Code for Google Play"
                className="w-40 h-40 mx-auto"
              />
            </div>
            <a
              href="https://play.google.com/store/apps"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 mt-2"
            >
              <img src={googleBadge} alt="Get it on Google Play" className="h-12" />
            </a>
          </motion.div>
        </div>

        <div className="mt-12 flex justify-center gap-3 text-neutral-500 dark:text-neutral-400 text-sm">
          <Smartphone className="w-4 h-4" />
          <span>Scan the QR code to download the app directly on your phone.</span>
        </div>
      </div>
    </section>
  );
}
