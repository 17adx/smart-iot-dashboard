# 🎛️ Smart IoT Dashboard

[![React](https://img.shields.io/badge/Frontend-React%20%7C%20Vite-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Django](https://img.shields.io/badge/Backend-Django%20REST-092E20?style=flat&logo=django&logoColor=white)](https://www.djangoproject.com/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791?style=flat&logo=postgresql&logoColor=white)](https://www.postgresql.org/)

A responsive, full-stack Internet of Things (IoT) dashboard designed for smart home and automation environments. This project provides an intuitive, centralized control panel to monitor activities, manage different zones, and interact with connected appliances in real-time.

---

## 📸 Preview

<!-- Replace with your actual project screenshots / GIFs -->
<p align="center">
  <img src="https://via.placeholder.com/800x450?text=Smart+IoT+Dashboard+Preview" alt="Smart IoT Dashboard" width="100%" />
</p>

---

## 📖 About The Project

As IoT systems become more integrated into daily life, having a centralized, responsive, and user-friendly control interface is essential. This dashboard was developed to simulate a complete smart home ecosystem. It features real-time state management, secure token-based authentication, and a clean, modern UI optimized for all devices.

The project highlights full-stack capabilities, bridging a modular React frontend with a robust Django REST backend, ensuring scalable and secure device management.

---

## ✨ Key Features

- 🏠 **Zone Management:** Categorize and control devices based on their location (e.g., Living Room, Kitchen, Garage).
- ⚡ **Real-Time Device Control:** Toggle switches for lighting, climate control (AC), and security cameras seamlessly.
- 📊 **Activity Monitoring:** Visual metrics and status updates for power consumption and active devices.
- 🔐 **Secure Access:** User authentication using JWT (JSON Web Tokens) to ensure private and secure access.
- 📱 **Responsive UI:** Fully optimized layout using Tailwind CSS for desktop, tablet, and mobile views.

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework:** React.js powered by Vite for rapid development.
- **Styling:** Tailwind CSS, Lucide React (Icons).
- **State Management:** Custom React Hooks and Context API.
- **Deployment:** Vercel

### **Backend**
- **Framework:** Python, Django, Django REST Framework (DRF).
- **Authentication:** Simple JWT / Token-based auth.
- **Database:** PostgreSQL.
- **Deployment:** Render / Railway

---

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- PostgreSQL

### 1. Frontend Setup
```bash
# Clone the repository
git clone [https://github.com/17adx/smart-iot-dashboard.git](https://github.com/17adx/smart-iot-dashboard.git)
cd smart-iot-dashboard/frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
