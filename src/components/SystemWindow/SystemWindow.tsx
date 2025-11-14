"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import "./systemWindow.css";

export default function SystemWindow() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="system-popup"
    >
      <Image
        src="/system/alarm-window.png"
        width={1200}
        height={900}
        alt="Alarm popup"
        className="system-popup-image"
        priority
      />
    </motion.div>
  );
}
