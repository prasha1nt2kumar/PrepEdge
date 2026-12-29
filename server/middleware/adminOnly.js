export const adminOnly = async (req, res, next) => {

  try {

    if (!req.user) {
      return res.status(401).json({
        message: "Login required"
      });
    }

    if (req.user.admin !== true) {
      return res.status(403).json({
        message: "Admin access required"
      });
    }

    next();

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};