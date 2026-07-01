const admin = (req, res, next) => {
  // Check if req.user exists and has isAdmin set to true
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as an administrator' });
  }
};

module.exports = { admin };
