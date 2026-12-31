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
  name: "M.S Dental Clinic",
  tagline: "Smile, Eat and Live Better.",
  shortDescription:
    "At M.S Dental Clinic, we offer comprehensive dental implant solutions to restore missing teeth, improve chewing ability and help you regain confidence. With 13+ years of dental expertise, we focus on personalised treatment planning, modern dental techniques and strict sterilisation protocols.",
  heroImage: "/images/clinic.png",
  // ---------------------------------------------------------------
  // Doctor / About
  // ---------------------------------------------------------------
  doctor: {
    name: "Dr. Suresh", // PLACEHOLDER name
    qualification: "Dental Surgeon & Implantologist", // PLACEHOLDER
    experience: "13+ years of clinical experience", // PLACEHOLDER
    bio: "Dr. Suresh is a Dental Surgeon and Implantologist at M.S Dental Clinic, Perumbakkam. He focuses on dental implant treatments, tooth replacement and personalised dental care.",
    photo: "/images/suresh.png", // swap with the real photo (WebP)
  },

  // ---------------------------------------------------------------
  // Contact details
  // ---------------------------------------------------------------
  contact: {
    // WhatsApp number: digits only, country code first, no + or spaces.
    // PLACEHOLDER number — replace with the clinic's real WhatsApp number.
    whatsapp: "919789037308",
    phoneDisplay: "+91 97890 37308", // PLACEHOLDER
    email: "", // PLACEHOLDER (.example is a reserved demo domain)
    address: "MS DENTAL CLINIC, 3/347, Nookampalayam Rd, above NEW IYANGAR BAKERY & SWEETS, opposite to west gate of Advent Christian Church, Perumbakkam, Tamil Nadu 600100", // PLACEHOLDER
    // Google Maps embed URL (must end in output=embed) for the Location section.
    mapEmbedUrl:
      "https://www.google.com/maps?q=M.S+Dental+Clinic+Nookampalayam+Main+Road+Perumbakkam+Chennai&output=embed",
    // Normal Google Maps link for the "Get Directions" button.
    mapLink: "https://www.google.com/maps/place/MS+DENTAL+CLINIC/@12.9068347,80.1996619,17z/data=!4m12!1m5!3m4!1s0x3a525c0feb8e45ab:0x4301b738ddd66d2e!2sMS+DENTAL+CLINIC!11m1!2e1!3m5!1s0x3a525c0feb8e45ab:0x4301b738ddd66d2e!8m2!3d12.9068347!4d80.1996619!16s%2Fg%2F11cjj2f6n_?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  },

  // ---------------------------------------------------------------
  // Timings
  // ---------------------------------------------------------------
  // Shown in the timings table. Keep this in sync with openTime/closeTime.
  timings: [
    { days: "Monday – Sunday", hours: "9:00 AM – 10:00 PM" },
    { days: "Sunday", hours: "Open" },

  ],
  // Days the clinic is closed. Used to block dates in the booking form.
  // Use full English day names: "Sunday", "Monday", ...
  closedDays: ["Sunday"],
  // Booking slot settings. Times are 24-hour "HH:MM".
  slotMinutes: 30,
  openTime: "9:00",
  closeTime: "22:00",

  // ---------------------------------------------------------------
  // Services (6 items). `icon` is a Lucide icon name in kebab-case.
  // ---------------------------------------------------------------
  services: [
    {
      title: "Dental Implants",
      description: "Replace missing teeth with dental implants designed to restore your smile, comfort and chewing ability.",
      icon: "heart",
    },
    {
      title: "Vertigo Assessment",
      description: "Assessment of dizziness and balance problems to help identify possible causes and guide further care.",
      icon: "brain",
    },
    {
      title: "Hearing Aids",
      description: "Hearing support solutions to improve everyday communication and make listening more comfortable.",
      icon: "ear",
    },
    {
      title: "Root Canal Treatment",
      description: "Treat infected or damaged teeth to relieve discomfort and help preserve your natural teeth.",
      icon: "syringe",
    },
    {
      title: "Braces & Aligners",
      description: "Orthodontic options to straighten teeth and improve bite.",
      icon: "smile",
    },
    {
      title: "Children's Dental Care",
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
    { value: "13+", label: "Years of experience" },
    { value: "24/7🕛", label: "Dental assistance" },
    { value: "4.9⭐", label: "Google rating" },
  ],

  // ---------------------------------------------------------------
  // Patient reviews (3 to 4). PLACEHOLDER text — add real Google
  // reviews later, only with the patient's permission.
  // ---------------------------------------------------------------
  reviews: [
    {
      name: "Balamurugan Monohar",
      text: "Root Canal - We were travelling back to Germany and my wife needed a root canal and a dental filling. She was very nervous and anxious about the pain, but honestly, the whole experience went much better than we expected. The doctor performed the treatment so gently that she didn't experience any pain or discomfort. He was very patient, explained everything clearly before the procedure, and made sure we were comfortable throughout. I also liked that he suggested a treatment plan based on the patient's individual needs. Really happy with the experience and grateful for the care he provided. Would definitely recommend him to anyone looking for a good, caring and trustworthy dentist!",
      rating: 5,
    },
    {
      name: "Santhosh Kumar",
      text: "Good environment, equipped with latest dental equipments",
      rating: 5,
    },
    {
      name: "Sankar S",
      text: "Friendly Doctor - We have been visiting this clinic for more than 2 years whenever we have any teeth related issues. The doctor is very helpful and knowledgeable. He explains the complete issue , explains us possible options. Some of the services we availed - fillings, RCT treatments, complex wisdom tooth removal. I also observed that they invite specialist doctors, which is very important now a days. The best part is he is reachable via phone , responding to messages at the earliest possible. They also use good software and keep track of our treatments and the amazing part is they retrieve it in seconds and understand our new issue , easily relating to old history etc. As a IT person, I like the way they are storing and retrieving the data 😊",
      rating: 4,
    },
  ],

  // ---------------------------------------------------------------
  // Booking form: "Reason for visit" dropdown options
  // ---------------------------------------------------------------
  consultReasons: [
    "Tooth/Teeth pain",
    "Missing tooth/teeth",
    "Teeth Straightening",
    "Cleaning",
    "Hearing problem",
    "Dizziness or Balance problems",
    "Child checkup",
    "Other"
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
    title: "M.S Dental Clinic | Dental Clinic in Perumbakkam, Chennai",
    description:
      "At M.S Dental Clinic, we offer comprehensive dental implant solutions to restore missing teeth, improve chewing ability and help you regain confidence. With 13+ years of dental expertise, we focus on personalised treatment planning, modern dental techniques and strict sterilisation protocols.",
    area: "Perumbakkam",
    // Demo build: keep search engines from indexing the template.
    // Set to false for the real clinic website.
    noindex: true,
  },
};
