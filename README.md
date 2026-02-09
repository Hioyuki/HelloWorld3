TypeScript Project: Virtual Camera Monitoring System
Overview
Project Description

As a software engineer exploring TypeScript and asynchronous programming, I developed a Virtual Camera Monitoring System using Node.js and TypeScript.
This project simulates a camera that activates automatically when sensor values exceed a predefined threshold.

The system is designed as a terminal-based application, focusing on software architecture rather than physical hardware control. It demonstrates core TypeScript features such as strong typing, classes, recursion, asynchronous execution, and exception handling.

The project consists of the following components:

Sensor Module: Generates asynchronous sensor data.

Camera Module: Simulates camera operations such as start, stop, and photo capture.

Monitoring System: Orchestrates sensor input and camera activation logic.

Purpose of the Project

The primary goal of this project was to gain hands-on experience with TypeScript as a strongly typed superset of JavaScript. Through this project, I aimed to:

Understand how TypeScript improves reliability with static typing.

Practice designing modular systems using classes and encapsulation.

Implement asynchronous logic using async/await.

Apply recursion in a practical example.

Learn how to throw and handle custom exceptions.

Build terminal-based software suitable for Node.js environments.

Software Demo

This project runs entirely in the terminal and displays real-time output such as:

Sensor values

Camera activation messages

Error handling messages

Stored sensor history

(Execution via node dist/index.js after TypeScript compilation)

Development Environment
Tools & Infrastructure

Operating System: macOS / Linux

Runtime: Node.js (v18+)

Editor: Visual Studio Code

Build Tool: TypeScript Compiler (tsc)

Programming Language & Libraries

TypeScript

Strong typing and type inference

Class-based architecture

Custom error handling

Node.js Standard Libraries

console for terminal output

Promise and setTimeout for async simulation

System Design Overview
Core Components

Camera Class

Simulates camera behavior

Methods:

start()

stop()

takePhoto()

Sensor Class

Asynchronously generates random sensor values

Simulates real-world sensor delays

MonitoringSystem Class

Coordinates sensor readings and camera activation

Stores sensor history in a list

Validates sensor input and throws exceptions when invalid

Recursive Utility Function

Fibonacci calculation implemented using recursion

Demonstrates recursive logic independent of system flow

Technical Requirements Fulfilled

This project satisfies the following module requirements:

Display output to the terminal

Uses console.log() extensively

Recursion

Implemented via a recursive Fibonacci function

Classes

Camera, Sensor, MonitoringSystem, and custom Error class

Lists

Stores historical sensor values in an array

Asynchronous functions

Sensor reading and monitoring loop use async/await

Exception Handling

Custom SensorError class

try/catch blocks to handle runtime issues

Example Use Case

The system periodically reads sensor values.

If a value exceeds the defined threshold:

The camera starts

A photo is “captured”

The camera stops

All sensor values are stored and displayed at the end of execution.

Useful Websites

TypeScript Official Documentation

Node.js Documentation

MDN Web Docs – JavaScript Promises

Future Work

Connect the system to a real camera module (e.g., Raspberry Pi Camera).

Replace simulated sensors with real hardware input.

Add file logging for sensor data.

Implement unit testing using Jest.

Introduce ESLint/TSLint for static code analysis.

Extend the system into a web-based dashboard.
