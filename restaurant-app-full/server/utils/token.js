const crypto = require("crypto");

const secret = () => process.env.JWT_SECRET || "dev-secret-change-me";
const b64 = (text) => Buffer.from(text).toString("base64url");
const mac = (body) => crypto.createHmac("sha256", secret()).update(body).digest("base64url");

// Creates a signed token that expires after 7 days
function signToken(payload) {
  const body = b64(JSON.stringify({ ...payload, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 }));
  return `${body}.${mac(body)}`;
}

// Returns the payload if the token is valid and not expired, otherwise null
function verifyToken(token) {
  const [body, sig] = String(token || "").split(".");
  if (!body || !sig) return null;
  const a = Buffer.from(sig);
  const b = Buffer.from(mac(body));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const payload = JSON.parse(Buffer.from(body, "base64url").toString());
  return payload.exp > Date.now() ? payload : null;
}

module.exports = { signToken, verifyToken };
