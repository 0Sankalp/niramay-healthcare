# 🚀 NIRAMAY Deployment & "Go-Live" Guide
**Intelligent Multi-Disease Diagnostic Decision Support System**  
*Created by Sankalp & Vansh | GL Bajaj College of Technology & Management*

---

## 🌟 Overview: 3 Best Ways to Go Live

| Method | Best For | Setup Time | Cost | Link Type |
| :--- | :--- | :--- | :--- | :--- |
| **1. Render.com (Recommended)** | Permanent 24/7 Cloud Hosting for Project Submission | ~5 minutes | **100% FREE** | `https://niramay.onrender.com` |
| **2. Cloudflare / Ngrok Tunnel** | Instant 10-second Live Link from Laptop for Viva / Arun Sir | **10 seconds** | **100% FREE** | `https://<random>.trycloudflare.com` |
| **3. PythonAnywhere** | Direct Python Web Hosting without Docker | ~4 minutes | **100% FREE** | `https://sankalp.pythonanywhere.com` |

---

## Option 1: Deploy on Render.com (Recommended & Permanent 24/7)

Render provides free cloud hosting with automatic SSL (`https://`) and seamless GitHub integration.

### Step 1: Push Code to GitHub
1. Open your terminal in `D:\Collections\Disease_Prediction_System`.
2. Run the following Git commands:
   ```bash
   git init
   git add .
   git commit -m "Deploy NIRAMAY Healthcare AI"
   ```
3. Go to [GitHub.com](https://github.com), create a new repository called `niramay-healthcare-ai`, and push your code:
   ```bash
   git remote add origin https://github.com/<your-username>/niramay-healthcare-ai.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy on Render
1. Go to **[https://render.com](https://render.com)** and Sign Up with your GitHub account.
2. Click the **"New +"** button at the top right → Select **"Web Service"**.
3. Select your `niramay-healthcare-ai` repository and click **Connect**.
4. Fill in the deployment settings:
   - **Name**: `niramay-health` (or your preferred name)
   - **Region**: `Singapore` or `Frankfurt` (closest to India)
   - **Branch**: `main`
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn app:app`
   - **Instance Type**: `Free`
5. Click **"Create Web Service"**.
6. Render will automatically build the models and launch your project in 1-2 minutes!
7. 🎉 Your live URL will be: `https://niramay-health.onrender.com`

---

## Option 2: Instant 10-Second Live Link (Best for Viva / Classroom Demo)

If you want to share a live link with **Arun Sir** or your evaluators right now directly from your laptop without uploading code anywhere:

### Method A: Cloudflare Quick Tunnel (No Login Required)
1. Run this single command in PowerShell/Terminal:
   ```powershell
   winget install Cloudflare.cloudflared
   ```
2. Start your NIRAMAY app on port 5000:
   ```powershell
   python app.py
   ```
3. In a second terminal window, run:
   ```powershell
   cloudflared tunnel --url http://127.0.0.1:5000
   ```
4. You will instantly get a live public link (e.g. `https://random-words.trycloudflare.com`) that anyone anywhere in the world can open on their phone or laptop!

---

## Option 3: Deploy on PythonAnywhere

1. Go to **[https://www.pythonanywhere.com](https://www.pythonanywhere.com)** and create a free beginner account.
2. Open a **Bash Console** in your dashboard.
3. Clone your GitHub repo or upload files:
   ```bash
   git clone https://github.com/<your-username>/niramay-healthcare-ai.git
   cd niramay-healthcare-ai
   pip install --user -r requirements.txt
   ```
4. In the **Web** tab, click **"Add a new web app"** → Choose **Flask** → **Python 3.12**.
5. Set the path to `app.py` and click **Reload**.
6. Your live URL will be: `https://<your-username>.pythonanywhere.com`

---

## 🔒 Production Environment Variables (Optional)

If you want to enable live SMS/Email dispatch in production:
- In Render Dashboard → Go to **Environment** tab:
  - `FAST2SMS_API_KEY`: `your_fast2sms_api_key` (for real mobile SMS)
  - `NIRAMAY_SMTP_USER`: `your_email@gmail.com`
  - `NIRAMAY_SMTP_PASS`: `your_gmail_app_password`
