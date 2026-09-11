import * as OTPAuth from "otpauth";

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { code } = req.body || {};

  if (!code || typeof code !== "string") {
    return res.status(400).json({ error: "Missing code" });
  }

  const secretBase32 = process.env.TOTP_SECRET;
  const adminPassword = process.env.ADMIN_PASSWORD;

  // First, check if it's the static admin password
  if (adminPassword && code === adminPassword) {
    return res.status(200).json({ valid: true, admin: true });
  }

  if (!secretBase32) {
    return res.status(500).json({ error: "Server misconfigured: TOTP_SECRET not set" });
  }

  const totp = new OTPAuth.TOTP({
    issuer: "STPD Auth",
    label: "SWAYAM TestPrep Dev",
    algorithm: "SHA1",
    digits: 6,
    period: 30,
    secret: OTPAuth.Secret.fromBase32(secretBase32),
  });

  // window: 1 allows codes from the previous/next 30s step too,
  // to tolerate small clock drift between phone and server.
  const delta = totp.validate({ token: code, window: 1 });

  const valid = delta !== null;

  if (valid) {
    return res.status(200).json({ valid: true, admin: false });
  } else {
    return res.status(401).json({ valid: false, admin: false });
  }
}
