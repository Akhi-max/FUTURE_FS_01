Here’s a polished, professional **GitHub-ready README.md** you can directly copy and use:

---

# 🚀 Samrudh V Kulkarni — Developer Portfolio

A modern, full-stack personal portfolio built using **React + Vite** for the frontend and **Node.js + Express + MongoDB** for the backend. Designed with a sleek dark UI, smooth animations, and a fully functional contact system.


## ✨ Features

* 🎯 **Animated Hero Section**

  * Particle background canvas
  * Typewriter text effect
  * Smooth entrance animations

* 👨‍💻 **About Section**

  * Personal bio
  * Stats & highlights
  * Resume download

* 🧠 **Skills Section**

  * Categorized skills
  * Animated progress bars

* 📂 **Projects Showcase**

  * Filterable project cards
  * GitHub & Live demo links

* 📬 **Contact System**

  * Form validation
  * Saves messages to MongoDB
  * Sends email notifications via Nodemailer

* 🎨 **UI/UX Enhancements**

  * Custom cursor
  * Gradient orbs & noise textures
  * Fully responsive design

* 🔍 **SEO Optimized**

  * Meta tags & Open Graph support

---

## 🗂️ Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   └── resume.pdf
├── backend/
│   ├── server.js
│   ├── routes/contact.js
│   ├── models/Message.js
│   └── .env.example
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## ⚙️ Tech Stack

| Layer      | Technology                   |
| ---------- | ---------------------------- |
| Frontend   | React 18, Vite, Tailwind CSS |
| Animations | Framer Motion                |
| Typewriter | react-type-animation         |
| Icons      | react-icons                  |
| API Calls  | Axios                        |
| Backend    | Node.js, Express             |
| Database   | MongoDB, Mongoose            |
| Email      | Nodemailer (Gmail SMTP)      |

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/samrudhvkulkarni/portfolio.git
cd portfolio
```

---

### 2️⃣ Frontend Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

📍 Runs at: `http://localhost:5173`

---

### 3️⃣ Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

📍 Runs at: `http://localhost:5000`

---

## 🔐 Environment Variables

### 📁 Backend (`backend/.env`)

| Variable        | Description                 |
| --------------- | --------------------------- |
| PORT            | Server port (default: 5000) |
| MONGODB_URI     | MongoDB connection string   |
| EMAIL           | Gmail address               |
| EMAIL_PASS      | Gmail App Password          |
| RECIPIENT_EMAIL | Where messages are sent     |
| CLIENT_URL      | Frontend URL (for CORS)     |

---

### 🔑 Gmail Setup (Important)

To enable email functionality:

1. Go to your Google Account → Security
2. Enable **2-Step Verification**
3. Navigate to **App Passwords**
4. Generate a password for **Mail**
5. Use that password as `EMAIL_PASS`

---

## 📝 Customization Checklist

* [ ] Update personal info in `Hero.jsx` & `About.jsx`
* [ ] Add your projects in `Projects.jsx`
* [ ] Modify skills in `Skills.jsx`
* [ ] Update social links
* [ ] Add your resume to `/public/resume.pdf`
* [ ] Update SEO meta tags in `index.html`
* [ ] Configure backend `.env`

---

## 🏗️ Build & Deployment

### Build Frontend

```bash
npm run build
```

Output will be in `/dist`

---

### 🚀 Deployment Options

| Service | Use Case     |
| ------- | ------------ |
| Vercel  | Frontend     |
| Netlify | Frontend     |
| Render  | Backend      |
| Railway | Backend      |
| VPS     | Full control |

---

## 📸 Screenshots

*Add screenshots here (Hero, Projects, Contact, etc.)*

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

```bash
# Fork the repo
# Create your feature branch
git checkout -b feature/your-feature

# Commit changes
git commit -m "feat: add your feature"

# Push to branch
git push origin feature/your-feature
```

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Samrudh V Kulkarni**

* GitHub: [https://github.com/samrudhvkulkarni](https://github.com/samrudhvkulkarni)
* LinkedIn: *Add your link*
* Portfolio: *Add your live site*

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!

---
