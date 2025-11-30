# Recruiter Assistant 🎯

**Recruiter Assistant** is a full-stack Chrome Extension + backend application that helps recruiters collect, organize and manage candidate LinkedIn profile links and related information — all in one place.

---

## 🚀 Features

- Chrome Extension to collect LinkedIn profile URLs  
- Auto-open multiple LinkedIn profile tabs at once  
- Backend API using Node.js + Express + Sequelize + PostgreSQL  
- Store and update candidate information (name, location, education, skills, etc.)  
- Dashboard UI inside the extension for manual data entry and edits  
- Search/filter by name / location / skills to quickly find candidates  
- Clean, responsive UI for recruiter-friendly workflow

---

## 🧱 Architecture

Chrome Extension (Popup + Dashboard interface)
⬇
Express Backend API (Node.js + Express)
⬇
PostgreSQL Database (Sequelize ORM)

yaml
Copy code

---

## 🛠 Tech Stack

| Part        | Technology / Library              |
|-------------|----------------------------------|
| Frontend    | HTML, CSS, JavaScript (Chrome Manifest V3) |
| Backend     | Node.js, Express.js             |
| Database    | PostgreSQL                     |
| ORM         | Sequelize                      |
| Browser APIs| chrome.storage, chrome.tabs      |

---

## 🔧 Setup & Installation

### 1. Backend Setup

```bash
cd backend
npm install
npm run dev
Make sure PostgreSQL server is running and your .env (if used) is configured correctly.
Default configuration expects:

Host: localhost

Port: 5432

Database: recruiter_assistant_db

PostgreSQL user & password defined accordingly

2. Extension Setup (Chrome)
Open Chrome and go to chrome://extensions

Enable Developer mode

Click Load unpacked

Select the extension folder inside the repo

Make sure extension appears with correct icon

Usage:

Paste 1–5 LinkedIn profile URLs into the popup → click Start Collecting

Tabs open automatically, Dashboard opens

Enter candidate details (name, location, education, skills…) → click Save

Data is saved to backend and persists in DB

Use the search bar in the Dashboard to filter and find candidates

📋 API Endpoints
Method	Endpoint	Description
POST	/api/profiles	Add a new candidate URL
GET	/api/profiles	Get all saved candidate records
PUT	/api/profiles/:url	Update candidate details

🖥 Demo Flow
Open Extension → Paste LinkedIn URLs → Start → Tabs + Dashboard open

In Dashboard → Fill candidate details → Save → Data stored in DB

Database reflects saved data (show via Postgres console)

Use search/filter to quickly find relevant candidates

💡 Potential Future Improvements
Auto-scrape profile data (name, headline, location, skills) from LinkedIn (requires consent & compliance)

Add resume upload + storage

Build role-matching feature based on skill requirements

Add user authentication to make it multi-user ready

Export candidates as CSV/Excel for offline sharing

🧑‍💻 Author
Sahana K. Katenahalli
Project hosted at: github.com/KK-SAHANA/RecruiterAssistant

📄 License
MIT License — feel free to use, modify, and extend.

yaml
Copy code

---

## ➤ What you should do now:

1. Copy the above content  
2. In your GitHub repo (`RecruiterAssistant`) → click **Add file → Create new file**  
3. Name it `README.md`  
4. Paste the content → Commit

---

If you like — I can prepare a **complete ZIP** of your project ready to submit (with README + instructions)  
so you just upload/submit in your college portal.  
Do you want me to build that ZIP for you now?
::contentReference[oaicite:0]{index=0}











ChatGPT can make mis
