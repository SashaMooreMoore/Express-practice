export function requestTime (req, res, next) {
    res.set('X-Request-Time', new Date().toISOString());
    next();
}