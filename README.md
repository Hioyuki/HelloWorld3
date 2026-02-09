# Networking Project: Python UDP Client-Server Communication

## Overview

### Project Description
This project is a **UDP-based Client-Server Communication Tool** developed in Python using the native `socket` library.  
It demonstrates **connectionless network communication** by enabling real-time data exchange between a macOS client and a Raspberry Pi server.

The system consists of two separate programs:

- **UDP Server (Raspberry Pi / Kali Linux)**  
  Listens on a specific port (`9999`), processes incoming datagrams, and returns responses based on predefined commands.

- **Interactive UDP Client (macOS)**  
  A terminal-based interface that allows users to send requests to the server and display responses in real time.

This project focuses on understanding **low-level networking concepts** rather than using high-level frameworks.

---

## Purpose of the Project

The primary goal of this project was to strengthen my understanding of **network programming and the OSI model** by implementing UDP communication from scratch.

Through this project, I aimed to:

- Understand the core differences between **TCP (connection-oriented)** and **UDP (connectionless)** communication
- Learn how data is encoded, transmitted, and decoded using **UTF-8**
- Practice working directly with the **Socket API**
- Troubleshoot real networking issues, including routing conflicts between **Wi-Fi and Ethernet** on a Raspberry Pi

---

## Software Demo Video

📺 **Demo Video**  
[Software Demo Video](https://youtu.be/eOVef9qlVGs)

---

## Development Environment

### Tools & Infrastructure
- **Hardware**
  - MacBook Air (Client)
  - Raspberry Pi 4 (Server)
- **Operating Systems**
  - macOS
  - Kali Linux
- **Network Configuration**
  - Direct Ethernet connection
  - Static IP address: `192.168.2.3`
- **Editors**
  - Visual Studio Code
  - Nano

---

## Programming Language & Libraries

### Language
- **Python 3.x**

### Libraries
- `socket` – Implements UDP-based network communication
- `datetime` – Generates real-time server timestamps
- `random` – Produces random values for dynamic responses

---

## Networking Implementation Details

This project satisfies the following networking requirements:

### 1. Client-Server Architecture
- The client and server are implemented as **separate programs**
- Communication occurs through UDP datagrams

### 2. Protocol
- **UDP (User Datagram Protocol)**
- Implemented using:
  ```python
  socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
