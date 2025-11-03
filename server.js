require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();

// ---------- CRITICAL MIDDLEWARE (must be BEFORE routes) ----------
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// CORS (allow cookies)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.header('Access-Control-Allow-Credentials', 'true');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// ---------- STATIC ----------
app.use('/css', express.static(path.join(__dirname, 'public', 'css')));
app.use('/js',  express.static(path.join(__dirname, 'public', 'js')));

// FullCalendar (deduped)
app.use('/calendar/core',    express.static(path.join(__dirname, 'node_modules', '@fullcalendar', 'core')));
app.use('/calendar/daygrid', express.static(path.join(__dirname, 'node_modules', '@fullcalendar', 'daygrid')));

// (Optional) if you actually use timegrid:
app.use('/calendar/timegrid', express.static(path.join(__dirname, 'node_modules', '@fullcalendar', 'timegrid')));

// ---------- ROUTES ----------
const authRoutes = require('./routes/api/auth.js');
const jobRoutes = require('./routes/api/jobs.js');
const sessionRoutes = require('./routes/api/sessions.js');

console.log('authRoutes:', typeof authRoutes);
console.log('jobRoutes:', typeof jobRoutes);
console.log('sessionRoutes:', typeof sessionRoutes);

app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/sessions', sessionRoutes);

// ---------- HTML PAGES ----------
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'views/login.html')));
app.get('/', require('./middleware/auth'), (req, res) => res.sendFile(path.join(__dirname, 'views/home.html')));
app.get('/job', require('./middleware/auth'), (req, res) => res.sendFile(path.join(__dirname, 'views/job.html')));
app.get('/logout', (req, res) => {
  res.clearCookie('token');
  res.redirect('/login');
});

// ---------- START ----------
app.listen(3000, () => console.log('http://localhost:3000'));
