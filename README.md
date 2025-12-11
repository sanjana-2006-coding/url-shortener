🚀 Smart URL Shortener

A clean, fast, full-stack URL shortener built with Node.js, Express, MongoDB, and Vanilla JavaScript, featuring a polished modern UI and support for custom aliases.

This project demonstrates backend API design, data modeling, request validation, and frontend integration — making it perfect for resumes and internship applications.

⭐ Features
🔗 URL Shortening

Converts long URLs into short, unique IDs

Generates 7-character random short codes

Supports custom aliases (e.g., /myname)

⚡ Fast Redirects

Short URLs instantly redirect to the original link

Automatic click counting & last-access tracking

🎨 Modern Frontend UI

Clean, centered card layout

Gradient background

Smooth input focus effects

Fully responsive

Zero frameworks → pure HTML, CSS, JS

🛡 Robust Backend

Input validation

Duplicate alias prevention

MongoDB schema with sparse indexes

Error handling for all edge cases

🛠 Tech Stack
Backend

Node.js

Express.js

MongoDB (Mongoose)

Crypto (for short ID generation)

Frontend

HTML5

CSS3 (custom modern styling)

Vanilla JavaScript (no frameworks)

📁 Project Structure
url-shortener/
│
├── public/
│   ├── index.html          → Frontend UI
│   ├── style.css           → Modern UI design
│   └── app.js              → Frontend JS (API calls)
│
├── src/
│   ├── index.js            → Express server
│   ├── config/
│   │   └── db.js           → MongoDB connection
│   ├── models/
│   │   └── Url.js          → Schema for short URLs
│   ├── utils/
│   │   └── generator.js    → Random ID generator
│   └── routes/
│       ├── url.js          → Shorten & redirect routes
│       └── health.js       → Status check route
│
├── .env                    → Environment variables
├── .gitignore
├── package.json
└── README.md

