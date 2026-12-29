// =====================================================================
// CLINIC CONFIG — the only file you edit for each new clinic.
// Everything shown on the site is read from here.
//
// Values marked "PLACEHOLDER" are demo data for the fictional clinic and
// MUST be replaced with facts the doctor confirms before going live.
// =====================================================================

export default {
  // ---------------------------------------------------------------
  // Clinic identity
  // ---------------------------------------------------------------
  name: "Smile Dental Care",
  tagline: "Gentle, clear dental care for the whole family.",
  shortDescription:
    "A neighbourhood dental clinic in Chennai offering checkups, cleanings and everyday dental care in a calm, clean setting.",

  // ---------------------------------------------------------------
  // Doctor / About
  // ---------------------------------------------------------------
  doctor: {
    name: "Dr. Aarthi Ramesh", // PLACEHOLDER name
    qualification: "BDS, MDS (Conservative Dentistry and Endodontics)", // PLACEHOLDER
    experience: "12+ years of clinical experience", // PLACEHOLDER
    bio: "Dr. Aarthi Ramesh practises general and restorative dentistry with a focus on preventive care and saving natural teeth. She explains each treatment option in plain language before any decision is made.",
    photo: "/images/doctor.webp", // swap with the real photo (WebP)
  },

  // ---------------------------------------------------------------
  // Contact details
  // ---------------------------------------------------------------
  contact: {
    // WhatsApp number: digits only, country code first, no + or spaces.
    // PLACEHOLDER number — replace with the clinic's real WhatsApp number.
    whatsapp: "919876543210",
    phoneDisplay: "+91 98765 43210", // PLACEHOLDER
    email: "hello@smiledentalcare.example", // PLACEHOLDER (.example is a reserved demo domain)
    address: "No. 12, 1st Main Road, Anna Nagar, Chennai, Tamil Nadu 600040", // PLACEHOLDER
    // Google Maps embed URL (must end in output=embed) for the Location section.
    mapEmbedUrl:
      "https://www.google.com/maps?q=Anna+Nagar,+Chennai,+Tamil+Nadu&output=embed",
    // Normal Google Maps link for the "Get Directions" button.
    mapLink: "https://www.google.com/maps/search/?api=1&query=Anna+Nagar+Chennai",
  },

  // ---------------------------------------------------------------
  // Timings
  // ---------------------------------------------------------------
  // Shown in the timings table. Keep this in sync with openTime/closeTime.
  timings: [
    { days: "Monday – Saturday", hours: "10:00 AM – 8:00 PM" },
    { days: "Sunday", hours: "Closed" },
  ],
  // Days the clinic is closed. Used to block dates in the booking form.
  // Use full English day names: "Sunday", "Monday", ...
  closedDays: ["Sunday"],
  // Booking slot settings. Times are 24-hour "HH:MM".
  slotMinutes: 30,
  openTime: "10:00",
  closeTime: "20:00",

  // ---------------------------------------------------------------
  // Services (6 items). `icon` is a Lucide icon name in kebab-case.
  // ---------------------------------------------------------------
  services: [
    {
      title: "General Checkup",
      description: "A routine examination to check teeth, gums and overall oral health.",
      icon: "stethoscope",
    },
    {
      title: "Teeth Cleaning",
      description: "Professional scaling and polishing to remove plaque and stains.",
      icon: "sparkles",
    },
    {
      title: "Tooth Pain Relief",
      description: "Diagnosis and treatment for toothache, sensitivity and cavities.",
      icon: "shield-plus",
    },
    {
      title: "Root Canal Treatment",
      description: "Care for infected or deeply decayed teeth to help save them.",
      icon: "syringe",
    },
    {
      title: "Braces & Aligners",
      description: "Orthodontic options to straighten teeth and improve bite.",
      icon: "smile",
    },
    {
      title: "Kids' Dentistry",
      description: "Child-friendly checkups and preventive care in a calm setting.",
      icon: "baby",
    },
  ],
  // ---------------------------------------------------------------
  // Facilities ("Why choose us", 6 items). `icon` is a Lucide icon name.
  // ---------------------------------------------------------------
  facilities: [
    {
      title: "Sterilized Instruments",
      description: "Instruments are cleaned and sterilized between every patient.",
      icon: "shield-check",
    },
    {
      title: "Modern Equipment",
      description: "Digital imaging and up-to-date dental equipment for accurate diagnosis.",
      icon: "microscope",
    },
    {
      title: "Calm Environment",
      description: "A quiet, clean clinic designed to help patients feel at ease.",
      icon: "heart-handshake",
    },
    {
      title: "Clear Treatment Plans",
      description: "Every option and cost is explained before treatment begins.",
      icon: "clipboard-list",
    },
    {
      title: "Family Friendly",
      description: "Care for children, adults and seniors under one roof.",
      icon: "users",
    },
    {
      title: "Easy Appointments",
      description: "Request a slot on WhatsApp and get a confirmation from the clinic.",
      icon: "calendar-check",
    },
  ],

  // ---------------------------------------------------------------
  // Stats shown in the Doctor section.
  // PLACEHOLDER: only keep numbers the doctor confirms are accurate.
  // "XX" makes the placeholder obvious so it is not mistaken for a fact.
  // ---------------------------------------------------------------
  stats: [
    { value: "XX+", label: "Years of experience" },
    { value: "XX,000+", label: "Patients treated" },
    { value: "X.X", label: "Google rating" },
  ],

  // ---------------------------------------------------------------
  // Patient reviews (3 to 4). PLACEHOLDER text — add real Google
  // reviews later, only with the patient's permission.
  // ---------------------------------------------------------------
  reviews: [
    {
      name: "Placeholder Patient 1",
      text: "[Placeholder] Replace this with a real review shared with permission.",
      rating: 5,
    },
    {
      name: "Placeholder Patient 2",
      text: "[Placeholder] Replace this with a real review shared with permission.",
      rating: 5,
    },
    {
      name: "Placeholder Patient 3",
      text: "[Placeholder] Replace this with a real review shared with permission.",
      rating: 4,
    },
  ],

  // ---------------------------------------------------------------
  // Booking form: "Reason for visit" dropdown options
  // ---------------------------------------------------------------
  consultReasons: [
    "General checkup",
    "Tooth pain",
    "Cleaning",
    "Root canal",
    "Braces / aligners",
    "Other",
  ],

  // ---------------------------------------------------------------
  // Theme colors. Change these three values to re-skin the whole site.
  // ---------------------------------------------------------------
  theme: {
    primary: "#0F9D9A",
    primaryDark: "#0B7A78",
    accent: "#F59E0B",
  },

  // ---------------------------------------------------------------
  // SEO and meta
  // ---------------------------------------------------------------
  seo: {
    title: "Smile Dental Care | Dental Clinic in Anna Nagar, Chennai",
    description:
      "Smile Dental Care in Anna Nagar, Chennai offers checkups, teeth cleaning, root canal treatment, braces and kids' dentistry. Request an appointment on WhatsApp.",
    city: "Chennai",
    area: "Anna Nagar",
    // Demo build: keep search engines from indexing the template.
    // Set to false for the real clinic website.
    noindex: true,
  },
};
