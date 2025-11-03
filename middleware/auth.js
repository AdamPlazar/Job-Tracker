// middleware/auth.js
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const token = req.cookies.token;

  // If no token, redirect for HTML pages; JSON for APIs
  if (!token) {
    const acceptsHtml =
      (req.headers.accept && req.headers.accept.includes('text/html')) ||
      req.headers['sec-fetch-dest'] === 'document';

    if (acceptsHtml) {
      return res.redirect('/login');            // ⬅️ HTML page request → go to login
    }
    return res.status(401).json({ error: 'No token' }); // ⬅️ API/XHR → JSON
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    const acceptsHtml =
      (req.headers.accept && req.headers.accept.includes('text/html')) ||
      req.headers['sec-fetch-dest'] === 'document';

    if (acceptsHtml) {
      return res.redirect('/login');
    }
    return res.status(401).json({ error: 'Invalid token' });
  }
};
