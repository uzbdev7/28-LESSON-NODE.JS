export function auth(req, res, next) {
    const token = req.headers["authorization"];
    if (!token || token !== "secret123") {
        return res.status(401).json({ error: "Unauthorized" });
    }
    next();
}
