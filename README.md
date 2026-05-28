# 🎓 DBMS Quiz — R L Jalappa Institute of Technology

> **A full-featured online quiz system for Database Management Systems — 2nd Year Engineering**

---

## 🚀 Live Demo

> **Deploy to GitHub Pages** — After uploading, your quiz link will be:
> ```
> https://<your-username>.github.io/<repo-name>/
> ```
> Share this link in your class WhatsApp/Telegram group!

---

## 📸 Features

| Feature | Details |
|---|---|
| 🔐 **User Accounts** | Register with Name, USN, Branch (CSE/AIML/ME/ECE), secure password |
| 🔑 **Quiz Password** | Class entry password: `DBMS2026` |
| 📋 **50 Questions** | 25 SQL Queries + 25 Theory — Mixed 1:2 pattern |
| 📊 **Visual Results** | Bar chart + Doughnut chart performance breakdown |
| 🏆 **Certificate** | Printable certificate with student name, score, grade — RLJIT branding |
| 📱 **Responsive** | Works on mobile, tablet, and desktop |
| 🔄 **Re-takeable** | Students can attempt multiple times |

---

## 📁 Project Structure

```
dbms-quiz/
├── index.html              ← Landing page + Login + Register
├── pages/
│   ├── quiz.html           ← Main quiz interface (50 questions)
│   └── results.html        ← Results with charts + certificate
├── js/
│   ├── questions.js        ← All 50 DBMS questions
│   └── app.js              ← Shared utilities
└── README.md
```

---

## 🧠 Question Breakdown

### SQL Queries (25 Questions)
Questions covering:
- `SELECT`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`
- `JOIN` (INNER, LEFT, subqueries)
- `IN`, `LIKE`, `BETWEEN`, `DISTINCT`
- `COUNT`, `SUM`, `AVG`, `MAX`, `MIN`
- `UPDATE`, `DELETE`, `TRUNCATE`
- `CREATE INDEX`, `CREATE PROCEDURE`
- String functions: `UPPER()`, `||` (concat)
- Set operations: `EXCEPT`

### Theory (25 Questions)
Topics covered:
- ACID Properties (Atomicity, Consistency, Isolation, Durability)
- Normalization (1NF, 2NF, 3NF, BCNF)
- E-R Diagrams (entities, attributes, relationships)
- Keys (Primary, Foreign, Candidate, Super, Composite)
- SQL Commands (DDL, DML, DCL, TCL)
- Joins, Views, Triggers, Stored Procedures
- Concurrency (Deadlock, Dirty Read, Non-Repeatable Read)
- Indexes (B-Tree, Hash, Bitmap)
- Relational Algebra (σ, π, ⋈)
- Transaction Isolation Levels
- Database Sharding

---

## 📦 Deploying to GitHub Pages (Step-by-Step)

### Step 1 — Create a GitHub Account
Go to [github.com](https://github.com) and sign up (free).

### Step 2 — Create a New Repository
1. Click **"New"** (green button on the left)
2. Repository name: `dbms-quiz` (or any name)
3. Set to **Public**
4. Click **"Create repository"**

### Step 3 — Upload Files
**Option A — Drag & Drop (Easiest):**
1. In your new repo, click **"uploading an existing file"**
2. Drag all files maintaining the folder structure:
   - `index.html` (root)
   - `js/questions.js`
   - `js/app.js`
   - `pages/quiz.html`
   - `pages/results.html`
   - `README.md`
3. Click **"Commit changes"**

**Option B — Git command line:**
```bash
git init
git add .
git commit -m "DBMS Quiz - RLJIT"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dbms-quiz.git
git push -u origin main
```

### Step 4 — Enable GitHub Pages
1. Go to your repo → **Settings** → **Pages** (left sidebar)
2. Under **Source**, select **"Deploy from a branch"**
3. Branch: **main** | Folder: **/ (root)**
4. Click **Save**

### Step 5 — Get Your Link ✅
After ~2 minutes, your site will be live at:
```
https://YOUR_USERNAME.github.io/dbms-quiz/
```

**Share this link in your class group!** 🎉

---

## 🔐 Access Credentials

| Type | Value |
|---|---|
| Quiz Password | `DBMS2026` |
| Student Login | Created by each student during registration |

Students must:
1. Create an account (Name, USN, Branch, Password)
2. Login with their credentials + quiz password `DBMS2026`
3. Attempt all 50 questions
4. View results + download certificate

---

## 📊 Grading Scale

| Percentage | Grade | Label |
|---|---|---|
| 90–100% | O | Outstanding |
| 80–89% | A+ | Excellent |
| 70–79% | A | Very Good |
| 60–69% | B+ | Good |
| 50–59% | B | Average |
| 40–49% | C | Pass |
| Below 40% | F | Needs Improvement |

> **Note:** All students receive a certificate regardless of score!

---

## 🛠️ Technologies Used

- **HTML5** — Structure
- **CSS3** — Styling with CSS variables, animations, gradients
- **Vanilla JavaScript** — No frameworks needed
- **Chart.js** (CDN) — Results visualization
- **Google Fonts** — Orbitron, Rajdhani, Share Tech Mono, Cinzel
- **localStorage** — User accounts & results storage
- **sessionStorage** — Active session management

---

## 👨‍💻 Customization

### Change Quiz Password
In `index.html`, find:
```javascript
if(qpass !== 'DBMS2026')
```
Change `'DBMS2026'` to your desired password.

### Add More Questions
In `js/questions.js`, add objects to the `DBMS_QUESTIONS` array:
```javascript
{
  id: 51, type: "query",  // or "theory"
  q: "Your question here\n\nSELECT * FROM table;",
  opts: ["Option A", "Option B", "Option C", "Option D"],
  ans: 0,  // 0-indexed correct answer
  explain: "Explanation here"
}
```

---

## 📝 Notes

- All data stored in browser's `localStorage` — no server needed!
- Each student manages their own account on their device
- Results are saved and can be reviewed after the quiz
- Certificate opens in a new window for printing/saving as PDF

---

## 🏫 Institution

**R L Jalappa Institute of Technology**  
Doddaballapur, Bangalore Rural District, Karnataka  
Department of Computer Science & Engineering

---

*Built for DBMS Assessment — 2nd Year Engineering, 2025-26*
