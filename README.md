# 🍃 GreenBite — Digital Food Waste Manager

**GreenBite** is a full-stack web application that helps individuals and communities reduce food waste through smart inventory tracking, expiry alerts, AI-powered food detection, recipe suggestions, and NGO donation matching.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📦 **Food Inventory** | Add, edit, and track food items with quantities and expiry dates |
| ⏰ **Expiry Alerts** | Automated email notifications for items nearing expiration |
| 📸 **AI Food Detection** | Camera-based food recognition using YOLOv5 object detection |
| 🔍 **OCR Expiry Scanning** | Extract expiry dates from product images using Tesseract OCR |
| 🍳 **Recipe Generator** | Get recipe suggestions from the Spoonacular API based on your inventory |
| 🤝 **NGO Donations** | Donate surplus food to NGOs with admin approval workflow |
| 💰 **Crowdfunding** | Community campaigns for food sustainability initiatives |
| 🏆 **Achievements** | Gamification with badges and rewards for waste reduction |
| 👥 **Role-Based Access** | Separate dashboards for Users, NGOs, and Admins |
| 📊 **Analytics Dashboard** | Visual charts showing inventory status and waste metrics |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Vite, Tailwind CSS, Radix UI, Framer Motion, Recharts |
| **Backend (Email)** | Node.js, Express, Nodemailer |
| **Backend (ML)** | Python, Flask, YOLOv5, OpenCV, Tesseract OCR |
| **Database** | Firebase Realtime Database |
| **Auth** | Firebase Authentication (Email/Password + Google OAuth) |
| **APIs** | Spoonacular (recipes) |

---

## 📁 Project Structure

```
greenBite-main/
├── src/
│   ├── components/       # Reusable UI components (Radix + shadcn/ui)
│   ├── pages/            # Page-level components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── server/           # Express email notification server
│   ├── firebaseConfig.js # Firebase initialization
│   ├── authService.js    # Auth helper functions
│   ├── UserContext.jsx   # Auth context provider
│   ├── ProtectedRoute.jsx# Route guard component
│   └── app.py            # Flask ML backend (YOLOv5 + OCR)
├── public/               # Static assets
├── .env.example          # Environment variable template
├── index.html            # Entry HTML
├── tailwind.config.js    # Tailwind configuration
├── vite.config.js        # Vite build configuration
└── package.json          # Dependencies and scripts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+
- **Python** 3.9+ (for ML backend)
- **Tesseract OCR** installed ([instructions](https://github.com/tesseract-ocr/tesseract))
- A **Firebase** project with Realtime Database and Authentication enabled

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/greenBite.git
cd greenBite/greenBite_update14march/greenBite-main
```

### 2. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and fill in your credentials:

| Variable | Description |
|----------|-------------|
| `VITE_FIREBASE_API_KEY` | Firebase API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_DATABASE_URL` | Firebase Realtime Database URL |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |
| `VITE_SPOONACULAR_API_KEY` | Spoonacular API key ([get one free](https://spoonacular.com/food-api)) |
| `VITE_API_URL` | Backend API URL (default: `http://localhost:5000`) |
| `SMTP_USER` | Gmail address for email notifications |
| `SMTP_PASS` | Gmail app password ([how to get one](https://support.google.com/accounts/answer/185833)) |

### 3. Install & Run the Frontend

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### 4. Run the Email Server (Optional)

```bash
node src/server/server.js
```

### 5. Run the ML Backend (Optional)

```bash
pip install flask flask-cors torch torchvision opencv-python pytesseract numpy
python src/app.py
```

> **Note:** You'll also need the YOLOv5 model weights (`best.pt`). Contact the team for access or train your own.

---

## 👥 User Roles

| Role | Access |
|------|--------|
| **User** | Food inventory, dashboard, recipe generator, achievements, donations |
| **NGO** | NGO-specific dashboard, donation management |
| **Admin** | User/NGO management, approval workflows, system overview |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) — UI component library
- [Radix UI](https://www.radix-ui.com/) — Accessible component primitives
- [YOLOv5](https://github.com/ultralytics/yolov5) — Object detection model
- [Spoonacular](https://spoonacular.com/) — Recipe API
- [Firebase](https://firebase.google.com/) — Backend-as-a-service
