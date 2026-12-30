// URL builders for WhatsApp and phone calls, used in the Hero, Floating Buttons,
// and eventually the Booking Form.

export function getWhatsappUrl(number, message = "") {
  const base = "https://wa.me/";
  const cleanNumber = number.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export function getTelUrl(number) {
  const cleanNumber = number.replace(/\D/g, "");
  return `tel:+${cleanNumber}`;
}
