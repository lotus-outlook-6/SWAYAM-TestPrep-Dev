import * as OTPAuth from "otpauth";
import QRCode from "qrcode";

// Generate a new random secret
const secret = new OTPAuth.Secret({ size: 20 });

const totp = new OTPAuth.TOTP({
  issuer: "MySite",          // change this to your site/app name
  label: "MySite Lock",      // change this to whatever label you want
  algorithm: "SHA1",
  digits: 6,
  period: 30,
  secret: secret,
});

const otpauthUrl = totp.toString();

console.log("\n=== SAVE THIS SECRET (put it in Vercel env var TOTP_SECRET) ===");
console.log(secret.base32);
console.log("\n=== Scan the QR code below in Google Authenticator / Authy ===");

QRCode.toString(otpauthUrl, { type: "terminal", small: true }, (err, url) => {
  if (err) throw err;
  console.log(url);
  console.log("\nOr use this URL to generate a QR code image:");
  console.log(otpauthUrl);
});
