---
title: "Autonomous Robots, Edge Vision on Raspberry Pi & GNSS Telemetry"
lang: "en"
slugKey: "autonomous-robots-embedded-gnss"
date: 2026-09-20
period: "2020–2026"
role: "Independent Builds · Robotics, Embedded Control & Edge Computer Vision"
domain: "embedded"
keyMetric: "40+ C++ sketches · 25 JS modules · 18 irrigation scripts · UBX GNSS · OpenCV & TensorFlow on Raspberry Pi"
stack: ["C++", "Python", "OpenCV", "TensorFlow", "Arduino UNO", "ESP32", "Raspberry Pi 4/5", "U-blox UBX"]
github: "https://github.com/ermolaevdi/autonomous-robots-embedded-gnss"
summary: "Independently built mobile robot lineup, binary UBX GNSS telemetry parser, onboard Raspberry Pi 4 vision (OpenCV + SSDLite MobileNet v2), and local Linux/Python server on Raspberry Pi 5."
cover: "/images/archive/raspberry_pi_robot.jpg"
featured: true
order: 3
---

## What I Built Independently

Every robot, telemetry parser, and automation node in this portfolio was designed, wired, programmed, and debugged independently – from power and sensor integration to closed-loop control, binary protocol parsing, and early onboard neural-network inference. That hands-on systems background enabled me to ramp quickly into ROS 2 and Booster K1 humanoid perception during my first semester at Central University.

## 1. Onboard Computer Vision & Linux Services on Raspberry Pi&nbsp;4 and Raspberry Pi&nbsp;5

Using a 4WD **Robo Pi** platform (Raspberry Pi 4, motor driver shield, `HC-SR04` ultrasonic rangefinder, pan-tilt 5 MP camera, and OLED display), I moved from reactive sensors to onboard vision:
- **Classical computer vision (`OpenCV`):** `HSV` color segmentation paired with a closed-loop **PID controller** for visual target tracking, QR code decoding, and face detection;
- **Onboard neural inference (`TensorFlow`):** ran `SSDLite MobileNet v2` object detection directly on the Raspberry Pi 4 CPU without cloud offloading;
- **Local edge server on Raspberry Pi 5:** deployed a Linux/Python web server for Smart Home and automated irrigation with sensor calibration, scheduling, and debounce safeguards.

<figure>
  <img src="/images/archive/raspberry_pi_robot.jpg" alt="4WD Robo Pi robot on Raspberry Pi 4 with pan-tilt camera and ultrasonic rangefinder" loading="lazy" />
  <figcaption>Robo Pi on Raspberry Pi 4: pan-tilt 5 MP camera running OpenCV and SSDLite MobileNet v2, HC-SR04 ultrasonic sensor, and OLED display.</figcaption>
</figure>

## 2. Autonomous Mobile Robot Lineup (40+ C++ Sketches, 25 JS Modules)

Rather than a single toy prototype, I built and tuned a broad series of autonomous platforms on **Arduino UNO** (C++, Sensor Shield v5.0) and **ESP32** (Wi-Fi/Bluetooth):
- **Control tasks solved:** self-balancing robot, telepresence platform, line-following, kegelring, obstacle avoidance, maze solving, and heading-hold control via electronic compass and `IMU`;
- **Codebase scale:** authored **40+ C++ sketches** for microcontrollers, ported core control loops into **25 JavaScript modules** on `Iskra JS` (12 progressive robot stages), and built **18 automated-irrigation scripts** with hysteresis thresholds and `RTC` timers to eliminate relay chatter near moisture boundaries.

## 3. GNSS Satellite Navigation & Binary UBX Protocol Parsing

For my standalone GPS tracker, speedometer, and odometer built on **Arduino UNO** + **U-blox NEO-M8N**, I:
- personally configured receiver profiles and update rates in **U-blox U-Center**;
- implemented UART telemetry parsing (NMEA 0183 and compact binary **UBX** frames) across 5 firmware revisions;
- logged coordinates and velocity every 5 seconds onto `microSD` in CSV format for post-run route visualization.

<figure>
  <img src="/images/archive/gnss_2.jpg" alt="Custom Arduino UNO GPS tracker and odometer with U-blox NEO-M8N receiver" loading="lazy" />
  <figcaption>Standalone GNSS tracker and odometer on Arduino UNO with U-blox NEO-M8N and microSD CSV logging.</figcaption>
</figure>

## Why This Grounds My Robotics & ML Work

Working directly with noisy `IMU` readings, `GNSS` drift, and tight Raspberry Pi compute budgets teaches a durable lesson for applied ML and robotics: algorithms only count when they stay stable under real sensor noise and edge hardware limits. Firmware, Iskra JS modules, and GNSS code live in the [GitHub repository](https://github.com/ermolaevdi/autonomous-robots-embedded-gnss), with additional hardware photos in the [2021–2024 archive](/en/archive/).
