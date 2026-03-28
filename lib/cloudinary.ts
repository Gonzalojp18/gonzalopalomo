// ── Cloudinary — Server-side config ───────────────────────────────
//
// Problema: Las variables de entorno en .env.local usan nombres
//           no estándar (name_cloudinary, api_key, API_SECRET)
//           en lugar del estándar CLOUDINARY_CLOUD_NAME, etc.
// Solución: Mapear manualmente al instanciar el cliente v2.
// Por qué server-only: las credenciales (api_key, API_SECRET)
//           nunca deben exponerse al cliente.

import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.name_cloudinary,
  api_key: process.env.api_key,
  api_secret: process.env.API_SECRET,
  secure: true,
});

export default cloudinary;
