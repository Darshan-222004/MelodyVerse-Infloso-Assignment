# 🎵 MelodyVerse/ConnectVerse – Full Stack Authentication Application

MelodyVerse is a secure full-stack authentication system built using **React.js (frontend)** and **Node.js + Express + MongoDB (backend)**.  
It provides a complete authentication flow — including signup with OTP verification, login with JWT tokens, “remember me,” and password reset features.

---

## ⚙️ Setup Instructions

### 1️⃣ Clone / Extract the Project
Download or unzip the folder and open it in **VS Code**.

---

### 2️⃣ Backend Setup (`melodyverse-backend`)
```bash
cd melodyverse-backend
npm install
```

**If dependencies fail to install, manually run:**
```bash
npm install express mongoose bcryptjs jsonwebtoken dotenv nodemailer helmet express-mongo-sanitize xss-clean cors morgan
npm install --save-dev nodemon
```

#### Create `.env` file inside `melodyverse-backend`
```bash
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/connectverse
JWT_SECRET=supersecretkey123
JWT_EXPIRES_IN=1h
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLIENT_URL=http://localhost:5174
NODE_ENV=development
```

#### Run Backend
```bash
npm run dev
```

✅ **Expected Output**
```
✅ Server running on port 4000
✅ MongoDB Connected
```

---

### 3️⃣ Frontend Setup (`melodyverse-frontend`)
```bash
cd melodyverse-frontend
npm install
npm run dev
```

**If dependencies fail to install, manually run:**
npm install react react-dom react-router-dom framer-motion lucide-react react-hot-toast axios
npm install --save-dev @vitejs/plugin-react autoprefixer postcss tailwindcss vite

**Access the app at:**  
👉 [http://localhost:5174](http://localhost:5174)

---

## 🎥 Quick Demo

1. **Sign Up** → Receive OTP in console (development mode)  
2. **Verify Email** → Use OTP from backend terminal  
3. **Login** → Access dashboard with JWT protection  
4. **Test Security** → Try invalid credentials or expired tokens  

---

## 🌟 Features

### 🔐 Authentication
* User registration with OTP email verification  
* Login using email/username and password  
* JWT-based session handling  
* “Remember Me” using localStorage  
* Forgot Password with secure reset link  
* Resend OTP for verification  

### 🛡️ Security
* Password hashing with bcrypt  
* Input sanitization with express-mongo-sanitize  
* XSS protection with xss-clean  
* Helmet for secure HTTP headers  
* Centralized error handling  

### 💌 Email Integration
* Mailtrap used for safe testing of OTP and reset links  
* Nodemailer handles all outgoing email logic  

### 🧩 UI / UX
* Responsive UI built with Tailwind CSS  
* Smooth gradient theme with dark mode  
* User-friendly login, signup, and reset flows  

---

## 🛠 Tech Stack

**Frontend:** React, Tailwind CSS, Vite, Framer Motion  
**Backend:** Node.js, Express, MongoDB, JWT, bcrypt  
**Security:** Helmet, CORS, XSS Protection, Mongo Sanitize  
**Tools:** Nodemailer, Mongoose, React Router, Mailtrap  

---

## 🧠 Testing Instructions
1. **Signup:** Register with your email → Check Mailtrap inbox for OTP.  
2. **Verify Email:** Enter OTP to activate your account.  
3. **Login:** Use verified credentials to sign in.  
4. **Forgot Password:** Request link → Reset password via email.  
5. **Check MongoDB Compass:** User data stored under `connectverse.users`.

---

## 👨‍💻 Developer
**Name:** Darshan N  
**Email:** [darshanbharadwaj04@gmail.com](mailto:darshanbharadwaj04@gmail.com)  
**Role:** Full Stack Developer  
**Database:** MongoDB (Local instance via Compass)

---

## 📦 Submission Checklist
- [ ] Zip both folders (`melodyverse-frontend` + `melodyverse-backend`)  
- [ ] Include this `README.md` in the root  
- [ ] Remove all `node_modules` (keep `package.json`)  
- [ ] Exclude `.env` files for security  
- [ ] Test extracted ZIP runs correctly  

---

## ✅ Submission Notes
* Removed `node_modules` before zipping.  
* Include this `README.md`.  
* Exclude `.env` for security.  
* Tested with local MongoDB and Mailtrap SMTP.

---

**MelodyVerse** – A secure, responsive, and production-ready authentication solution. 🎶
