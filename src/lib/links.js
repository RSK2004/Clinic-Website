// URL builders for WhatsApp and phone calls, used in the Hero, Floating Buttons,
// and eventually the Booking Form.

export function getWhatsappUrl(number, message = "") {
  const base = "https://wa.me/";
  const cleanNumber = number.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);
  return message ? `${base}${cleanNumber}?text=${encodedMessage}` : `${base}${cleanNumber}`;
}

export function getTelUrl(number) {
  const cleanNumber = number.replace(/\D/g, "");
  return `tel:+${cleanNumber}`;
}
