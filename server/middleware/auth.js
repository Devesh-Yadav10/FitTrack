const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Please authenticate to view this resource.',
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'fittrack_super_secure_jwt_secret_key_2026_tiastrain'
    );

    const user = await User.findById(decoded.id).select('-password_hash');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token is invalid or user no longer exists.',
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authentication token. Please log in again.',
    });
  }
};

module.exports = { protect };
