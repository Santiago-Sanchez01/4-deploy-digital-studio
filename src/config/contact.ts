// Configurar únicamente después de verificar la dirección de destino.
const email = process.env.CONTACT_EMAIL?.trim();
export const contactEmail = email && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? email : null;
