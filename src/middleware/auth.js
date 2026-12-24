const jwt = require("jsonwebtoken");
const auth = async (req, res, next) => {
    const authorization = req.headers.authorization
    if (!authorization) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    const token = authorization.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: "Unauthorize" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        console.log("error in auth middleware", error);
        return res.status(401).json({ message: "Unauthoriz" });
    }
}

module.exports = auth;
