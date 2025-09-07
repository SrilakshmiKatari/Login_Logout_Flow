require('dotenv').config({ path: require('path').join(process.cwd(), '.env') });
const fs = require('fs');
const path = require('path');
const express = require('express');
const session = require('express-session');
const SQLiteStore = require('connect-sqlite3')(session);
const cors = require('cors');
const helmet = require('helmet');

const authRoutes = require('./authRoutes');

const app = express();
const PORT = process.env.PORT || 4000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const isProd = process.env.NODE_ENV === 'production';

// ensure session dir exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

app.use(helmet());
app.use(express.json());
app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));

app.use(
  session({
    name: 'sid',
    secret: process.env.SESSION_SECRET || 'change-me',
    resave: false,
    saveUninitialized: false,
    store: new SQLiteStore({ db: 'sessions.sqlite', dir: dataDir }),
    cookie: {
      httpOnly: true,
      sameSite: isProd ? 'none' : 'lax',
      secure: isProd, // requires HTTPS in prod when true
      maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
    }
  })
);

app.use('/api', authRoutes);

app.get('/', (_req, res) => res.send('Auth server is running'));

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
