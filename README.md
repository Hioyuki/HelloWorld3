# Overview

As a software engineer, I am constantly exploring the intersection of high-level programming languages and hardware interaction. This project is a focused effort to master **TypeScript** in a resource-constrained environment, specifically the Raspberry Pi, to build a robust automated monitoring system. My goal was to move beyond simple scripts and implement professional software engineering patterns—such as **Object-Oriented Programming (OOP)**, **Asynchronous processing**, and **Recursive logic**—to control physical hardware.

The software is a **Smart Camera Monitoring System**. It simulates a sensor-driven environment where the system continuously polls for data. When specific environmental thresholds are met, the system autonomously triggers the Raspberry Pi camera module to capture high-definition still images.

The purpose of creating this software was to solve the challenge of synchronizing asynchronous hardware events (like camera shutter lag and sensor polling) with a clean, maintainable codebase. I specifically chose to implement a **recursive monitoring algorithm** to explore alternatives to standard iterative loops, ensuring the system can handle state transitions gracefully.

# Software Demo Video

[Click here to watch the demo video]([https://www.youtube.com/YOUR_VIDEO_URL_HERE](https://youtu.be/_DFIVMWPXxk))

# Development Environment

To ensure a modern development workflow on Linux-based hardware, I used the following tools:
* **Raspberry Pi 4/5**: The primary hardware platform.
* **Visual Studio Code (Remote SSH)**: For writing and debugging code directly on the Pi.
* **Node.js & NPM**: As the runtime environment and package manager.
* **TypeScript Compiler (tsc)**: To provide static typing and catch errors before deployment.
* **rpicam-apps (libcamera)**: The native Raspberry Pi camera stack for hardware interfacing.

### Programming Language
This project is written entirely in **TypeScript**. I utilized advanced features including:
* **Classes and Encapsulation** for hardware abstraction.
* **Promises and Async/Await** for non-blocking camera operations.
* **Recursive Functions** for the monitoring heartbeat.

# Useful Websites

During the 30+ hours of development and debugging, the following resources were invaluable:
* [TypeScript Documentation](https://www.typescriptlang.org/docs/)
* [Raspberry Pi Documentation - Camera](https://www.raspberrypi.com/documentation/computers/camera_software.html)
* [Node.js Child Process API](https://nodejs.org/api/child_process.html)
