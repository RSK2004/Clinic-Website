// WhatsApp booking message builder and validation helper.

// Strips spaces, dashes, +91, and leading 0, requiring exactly 10 digits starting with 6-9.
export function validateIndianPhone(phoneInput) {
  const cleaned = String(phoneInput).trim().replace(/[\s\-\+]/g, "");
  // If it starts with 91 and has 12 digits total (e.g. 919876543210), strip the country code 91
  let digits = cleaned;
  if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  }
  // If it starts with a leading 0 and has 11 digits
  if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }

  const isValid = /^[6-9]\d{9}$/.test(digits);
  return { isValid, digits };
}

export function validateName(nameInput) {
  const trimmed = String(nameInput).trim();
  const isValid = trimmed.length >= 2 && trimmed.length <= 60;
  return { isValid, trimmed };
}

export function buildBookingMessage(clinicName, { name, phone, date, time, reason }) {
  // Format date nicely e.g. "15 Jan 2027"
  let formattedDate = date;
  try {
    const d = new Date(date);
    if (!isNaN(d.getTime())) {
      formattedDate = d.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    }
  } catch {
    // fallback to raw date string if parsing fails
  }

  return `Hello ${clinicName}, I would like to request an appointment.
Name: ${name}
Phone: ${phone}
Date: ${formattedDate}
Time: ${time}
Reason: ${reason}`;
}
