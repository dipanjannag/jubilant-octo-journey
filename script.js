const eventDate = new Date("2026-05-07T12:00:00+05:30");

const parts = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

const pageDescription = document.getElementById("page-description");

function updateCountdown() {
  const now = new Date();
  const distance = eventDate.getTime() - now.getTime();

  if (distance <= 0) {
    parts.days.textContent = "00";
    parts.hours.textContent = "00";
    parts.minutes.textContent = "00";
    parts.seconds.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  parts.days.textContent = String(days).padStart(2, "0");
  parts.hours.textContent = String(hours).padStart(2, "0");
  parts.minutes.textContent = String(minutes).padStart(2, "0");
  parts.seconds.textContent = String(seconds).padStart(2, "0");
}

const reveals = document.querySelectorAll(".reveal");

const soundToggle = document.getElementById("sound-toggle");
const soundToggleLabel = document.getElementById("sound-toggle-label");
const languageButtons = document.querySelectorAll("[data-lang-choice]");

const translations = {
  en: {
    pageTitle: "Dipanjan & Upasona | Engagement Invitation",
    pageDescription:
      "A minimalist engagement lunch invitation for Dipanjan and Upasona at Pushpanjali, Durgapur on 7 May 2026.",
    languageSelector: "Select language",
    nameOne: "Dipanjan",
    nameTwo: "Upasona",
    nameConnector: "&",
    coupleNames: "Dipanjan & Upasona",
    blessings: "With the blessings of our families",
    invitationLabel: "Engagement Invitation",
    lead:
      "are inviting you to a small, heartfelt lunch as we celebrate our engagement with the people who make life feel full, familiar, and deeply loved.",
    together: "together",
    dateLabel: "Date",
    dateLine: "Thursday, 7 May 2026",
    venueLabel: "Venue",
    locationName: "Pushpanjali",
    locationCity: "Durgapur",
    locationFull: "Pushpanjali, Durgapur",
    viewInvitation: "View Invitation",
    openVenue: "Open Venue",
    saveTheDate: "Save the date",
    countdownAria: "Countdown to engagement lunch",
    daysLabel: "Days",
    hoursLabel: "Hours",
    minutesLabel: "Minutes",
    secondsLabel: "Seconds",
    cardNote:
      "A quiet lunch of rings, blessings, shared smiles, and the first gathering of our forever.",
    addToCalendar: "Add to Calendar",
    ambientSound: "Ambient Sound",
    soundOn: "Sound On",
    soundNote: "Optional and intentionally low-volume.",
    sectionInvitation: "Invitation",
    sectionHeading: "A small celebration made special by your presence",
    occasionLabel: "The occasion",
    occasionTitle: "Engagement Lunch",
    occasionBody:
      "Our families are coming together for an intimate lunch of blessings, ring exchange, and gentle celebration, and it would mean a great deal to have you with us.",
    whenLabel: "When",
    whenTitle: "Thursday",
    whenDate: "7 May 2026",
    whereLabel: "Where",
    quote: "“Some beginnings are quiet. The beautiful ones are never small.”",
    noteLabel: "A Note From Us",
    noteHeading: "More than anything, we want this lunch to feel like home.",
    noteBody:
      "This day is not only about a ceremony. It is about the people who have shaped us, stood by us, and will be part of every memory that follows. Your presence will make this celebration more personal, more joyful, and more complete.",
    galleryAria: "Selected photos of Dipanjan and Upasona",
    photoWideAlt: "Dipanjan and Upasona smiling together outdoors",
    photoPortraitAlt: "Dipanjan and Upasona standing together beneath an archway",
    photoSquareAlt: "Dipanjan and Upasona together in a close selfie",
    withLove: "With love",
    closingHeading: "We would be honored by your presence.",
    getDirections: "Get Directions"
  },
  bn: {
    pageTitle: "দীপাঞ্জন ও উপাসনা | এনগেজমেন্ট নিমন্ত্রণ",
    pageDescription:
      "৭ মে ২০২৬, পুষ্পাঞ্জলি, দুর্গাপুরে দীপাঞ্জন ও উপাসনার এনগেজমেন্ট লাঞ্চের নিমন্ত্রণ।",
    languageSelector: "ভাষা বেছে নিন",
    nameOne: "দীপাঞ্জন",
    nameTwo: "উপাসনা",
    nameConnector: "ও",
    coupleNames: "দীপাঞ্জন ও উপাসনা",
    blessings: "পরিবারের আশীর্বাদে",
    invitationLabel: "এনগেজমেন্ট নিমন্ত্রণ",
    lead:
      "আপনজনদের সঙ্গে আমাদের এনগেজমেন্ট উদযাপনের এই ছোট্ট, আন্তরিক মধ্যাহ্নভোজে আপনাকে সস্নেহ নিমন্ত্রণ।",
    together: "একসাথে",
    dateLabel: "তারিখ",
    dateLine: "বৃহস্পতিবার, ৭ মে ২০২৬",
    venueLabel: "স্থান",
    locationName: "পুষ্পাঞ্জলি",
    locationCity: "দুর্গাপুর",
    locationFull: "পুষ্পাঞ্জলি, দুর্গাপুর",
    viewInvitation: "নিমন্ত্রণ দেখুন",
    openVenue: "স্থান দেখুন",
    saveTheDate: "তারিখটি মনে রাখুন",
    countdownAria: "এনগেজমেন্ট লাঞ্চ শুরু হতে বাকি সময়",
    daysLabel: "দিন",
    hoursLabel: "ঘণ্টা",
    minutesLabel: "মিনিট",
    secondsLabel: "সেকেন্ড",
    cardNote: "আংটি, আশীর্বাদ, হাসিমুখ আর আমাদের নতুন পথচলার প্রথম একান্ত দুপুর।",
    addToCalendar: "ক্যালেন্ডারে যোগ করুন",
    ambientSound: "নরম সুর",
    soundOn: "সুর চলছে",
    soundNote: "ঐচ্ছিক, খুবই নরম ভলিউমে।",
    sectionInvitation: "নিমন্ত্রণ",
    sectionHeading: "আপনার উপস্থিতিতেই এই ছোট্ট আয়োজনটি সম্পূর্ণ হবে",
    occasionLabel: "অনুষ্ঠান",
    occasionTitle: "এনগেজমেন্ট লাঞ্চ",
    occasionBody:
      "আশীর্বাদ, আংটি বদল আর আপনজনদের সঙ্গে একান্ত উদযাপনের এই মধ্যাহ্নভোজে আপনাকে আমাদের পাশে পেলে খুব ভাল লাগবে।",
    whenLabel: "কবে",
    whenTitle: "বৃহস্পতিবার",
    whenDate: "৭ মে ২০২৬",
    whereLabel: "কোথায়",
    quote: "“শুরুর মুহূর্তগুলো অনেক সময় নিঃশব্দ হয়। তবু তাদের সৌন্দর্য কখনও ছোট নয়।”",
    noteLabel: "আমাদের কথা",
    noteHeading: "সবচেয়ে বেশি চাই, এই দুপুরটা যেন বাড়ির মতো আপন লাগে।",
    noteBody:
      "এই দিনটি শুধু একটি অনুষ্ঠান নয়। এটি তাদের নিয়ে, যারা আমাদের গড়ে তুলেছেন, পাশে থেকেছেন, আর আগামী সব স্মৃতির অংশ হয়ে থাকবেন। আপনাদের উপস্থিতি এই উদযাপনকে আরও আন্তরিক, আনন্দময় এবং সম্পূর্ণ করে তুলবে।",
    galleryAria: "দীপাঞ্জন ও উপাসনার নির্বাচিত ছবি",
    photoWideAlt: "খোলা আকাশের নিচে দীপাঞ্জন ও উপাসনার হাসিমাখা ছবি",
    photoPortraitAlt: "খিলানের নীচে দীপাঞ্জন ও উপাসনার একসঙ্গে দাঁড়িয়ে থাকা ছবি",
    photoSquareAlt: "দীপাঞ্জন ও উপাসনার একান্ত সেলফি",
    withLove: "সস্নেহে",
    closingHeading: "আপনাদের উপস্থিতি আমাদের জন্য বড় প্রাপ্তি হবে।",
    getDirections: "দিকনির্দেশ দেখুন"
  },
  as: {
    pageTitle: "দীপাঞ্জন আৰু উপাসনা | এনগেজমেন্ট নিমন্ত্ৰণ",
    pageDescription:
      "৭ মে' ২০২৬ তাৰিখে পুষ্পাঞ্জলি, দুৰ্গাপুৰত দীপাঞ্জন আৰু উপাসনাৰ এনগেজমেন্ট লাঞ্চলৈ নিমন্ত্ৰণ।",
    languageSelector: "ভাষা বাছনি কৰক",
    nameOne: "দীপাঞ্জন",
    nameTwo: "উপাসনা",
    nameConnector: "আৰু",
    coupleNames: "দীপাঞ্জন আৰু উপাসনা",
    blessings: "পৰিয়ালৰ আশীৰ্বাদত",
    invitationLabel: "এনগেজমেন্ট নিমন্ত্ৰণ",
    lead:
      "আপোনজনৰ সৈতে আমাৰ এনগেজমেন্ট উদযাপনৰ এই সৰু, আন্তৰিক মধ্যাহ্নভোজলৈ আপোনাক সস্নেহ নিমন্ত্ৰণ।",
    together: "একেলগে",
    dateLabel: "তাৰিখ",
    dateLine: "বৃহস্পতিবাৰ, ৭ মে' ২০২৬",
    venueLabel: "স্থান",
    locationName: "পুষ্পাঞ্জলি",
    locationCity: "দুৰ্গাপুৰ",
    locationFull: "পুষ্পাঞ্জলি, দুৰ্গাপুৰ",
    viewInvitation: "নিমন্ত্ৰণ চাওক",
    openVenue: "স্থান চাওক",
    saveTheDate: "তাৰিখটো মনত ৰাখিব",
    countdownAria: "এনগেজমেন্ট লাঞ্চলৈ অবশিষ্ট সময়",
    daysLabel: "দিন",
    hoursLabel: "ঘণ্টা",
    minutesLabel: "মিনিট",
    secondsLabel: "ছেকেণ্ড",
    cardNote: "আঙঠি, আশীৰ্বাদ, হাঁহি আৰু আমাৰ নতুন পথচলাৰ প্ৰথম অন্তৰংগ দুপৰীয়া।",
    addToCalendar: "কেলেণ্ডাৰত যোগ কৰক",
    ambientSound: "মৃদু সুৰ",
    soundOn: "সুৰ চলিছে",
    soundNote: "ঐচ্ছিক, খুব নীৰৱ ভলিউমত।",
    sectionInvitation: "নিমন্ত্ৰণ",
    sectionHeading: "আপোনাৰ উপস্থিতিয়েই এই সৰু আয়োজনক বিশেষ কৰি তুলিব",
    occasionLabel: "অনুষ্ঠান",
    occasionTitle: "এনগেজমেন্ট লাঞ্চ",
    occasionBody:
      "আশীৰ্বাদ, আঙঠি বদল আৰু আপোনজনৰ সৈতে অন্তৰংগ উদযাপনৰ এই মধ্যাহ্নভোজত আপোনাক আমাৰ কাষত পালে খুব ভাল লাগিব।",
    whenLabel: "কেতিয়া",
    whenTitle: "বৃহস্পতিবাৰ",
    whenDate: "৭ মে' ২০২৬",
    whereLabel: "ক'ত",
    quote: "“কিছুমান আৰম্ভণি নীৰৱ হয়। কিন্তু সিহঁতৰ সৌন্দৰ্য কেতিয়াও সৰু নহয়।”",
    noteLabel: "আমাৰ কথা",
    noteHeading: "আমাৰ আটাইতকৈ বেছি ইচ্ছা, এই দুপৰীয়াটো যেন ঘৰৰ দৰে আপোন লাগে।",
    noteBody:
      "এই দিনটো কেৱল এটা অনুষ্ঠান নহয়। এইটো তেওঁলোকৰ কথাও, যিসকলে আমাক গঢ়ি তুলিছে, কাষত আছে, আৰু আগন্তুক সকলো স্মৃতিৰ অংশ হৈ থাকিব। আপোনাৰ উপস্থিতিয়ে এই উদযাপনক আৰু অধিক আন্তৰিক, আনন্দময় আৰু সম্পূৰ্ণ কৰি তুলিব।",
    galleryAria: "দীপাঞ্জন আৰু উপাসনাৰ নিৰ্বাচিত ফটো",
    photoWideAlt: "খোলা পৰিবেশত দীপাঞ্জন আৰু উপাসনাৰ হাঁহিমুখীয়া ছবি",
    photoPortraitAlt: "খিলানৰ তলত দীপাঞ্জন আৰু উপাসনাৰ একেলগে থিয় হোৱা ছবি",
    photoSquareAlt: "দীপাঞ্জন আৰু উপাসনাৰ একান্ত ছেলফি",
    withLove: "সস্নেহে",
    closingHeading: "আপোনাৰ উপস্থিতি আমালৈ এক বিশেষ সন্মান হ'ব।",
    getDirections: "দিশ নিৰ্দেশ চাওক"
  }
};

let currentLanguage = "en";

let ambientContext = null;
let ambientEngine = null;

function normalizeLanguage(tag) {
  if (!tag) {
    return null;
  }

  const lowerTag = String(tag).toLowerCase();

  if (lowerTag.startsWith("bn")) {
    return "bn";
  }

  if (lowerTag.startsWith("as")) {
    return "as";
  }

  if (lowerTag.startsWith("en")) {
    return "en";
  }

  return null;
}

function getCopy(language = currentLanguage) {
  return translations[language] || translations.en;
}

function detectInitialLanguage() {
  const params = new URLSearchParams(window.location.search);
  const queryLanguage = normalizeLanguage(params.get("lang"));

  if (queryLanguage) {
    return queryLanguage;
  }

  try {
    const storedLanguage = normalizeLanguage(window.localStorage.getItem("invitation-language"));

    if (storedLanguage) {
      return storedLanguage;
    }
  } catch (error) {
    console.warn("Unable to read saved language", error);
  }

  const browserLanguages = [...(navigator.languages || []), navigator.language].filter(Boolean);

  for (const browserLanguage of browserLanguages) {
    const normalizedLanguage = normalizeLanguage(browserLanguage);

    if (normalizedLanguage === "bn" || normalizedLanguage === "as") {
      return normalizedLanguage;
    }
  }

  const isIndiaLocale = browserLanguages.some((browserLanguage) =>
    String(browserLanguage).toLowerCase().endsWith("-in")
  );
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  if (isIndiaLocale && timeZone === "Asia/Kolkata") {
    return "bn";
  }

  return "en";
}

function applyLanguage(language) {
  currentLanguage = translations[language] ? language : "en";

  const copy = getCopy(currentLanguage);

  document.documentElement.lang = currentLanguage;
  document.title = copy.pageTitle;

  if (pageDescription) {
    pageDescription.content = copy.pageDescription;
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (copy[key]) {
      element.textContent = copy[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;

    if (copy[key]) {
      element.setAttribute("aria-label", copy[key]);
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const key = element.dataset.i18nAlt;

    if (copy[key]) {
      element.alt = copy[key];
    }
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.langChoice === currentLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  updateSoundToggle(Boolean(ambientEngine));

  try {
    window.localStorage.setItem("invitation-language", currentLanguage);
  } catch (error) {
    console.warn("Unable to save selected language", error);
  }
}

function createAmbientEngine(context) {
  const masterGain = context.createGain();
  masterGain.gain.value = 0.028;
  masterGain.connect(context.destination);

  const padFilter = context.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 820;
  padFilter.Q.value = 0.4;
  padFilter.connect(masterGain);

  const baseTone = context.createOscillator();
  baseTone.type = "sine";
  baseTone.frequency.value = 196;

  const harmonyTone = context.createOscillator();
  harmonyTone.type = "triangle";
  harmonyTone.frequency.value = 246.94;

  const baseGain = context.createGain();
  baseGain.gain.value = 0.012;
  const harmonyGain = context.createGain();
  harmonyGain.gain.value = 0.008;

  baseTone.connect(baseGain);
  harmonyTone.connect(harmonyGain);
  baseGain.connect(padFilter);
  harmonyGain.connect(padFilter);

  const lfo = context.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 0.08;
  const lfoBaseGain = context.createGain();
  lfoBaseGain.gain.value = 0.0035;
  const lfoHarmonyGain = context.createGain();
  lfoHarmonyGain.gain.value = 0.0025;
  lfo.connect(lfoBaseGain);
  lfo.connect(lfoHarmonyGain);
  lfoBaseGain.connect(baseGain.gain);
  lfoHarmonyGain.connect(harmonyGain.gain);

  baseTone.start();
  harmonyTone.start();
  lfo.start();

  let chimeTimer = null;

  function playChime() {
    const now = context.currentTime + 0.05;
    const chime = context.createOscillator();
    const chimeGain = context.createGain();
    const chimeFilter = context.createBiquadFilter();
    const tones = [523.25, 659.25, 783.99];
    const frequency = tones[Math.floor(Math.random() * tones.length)];

    chime.type = "sine";
    chime.frequency.setValueAtTime(frequency, now);
    chime.frequency.exponentialRampToValueAtTime(frequency * 1.4, now + 1.8);

    chimeFilter.type = "lowpass";
    chimeFilter.frequency.value = 1700;
    chimeFilter.Q.value = 0.3;

    chimeGain.gain.setValueAtTime(0.0001, now);
    chimeGain.gain.exponentialRampToValueAtTime(0.012, now + 0.04);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

    chime.connect(chimeFilter);
    chimeFilter.connect(chimeGain);
    chimeGain.connect(masterGain);

    chime.start(now);
    chime.stop(now + 4);
  }

  function scheduleChime() {
    const delay = 14000 + Math.random() * 12000;
    chimeTimer = window.setTimeout(() => {
      playChime();
      scheduleChime();
    }, delay);
  }

  scheduleChime();

  return {
    stop() {
      const now = context.currentTime;
      if (chimeTimer) {
        window.clearTimeout(chimeTimer);
      }
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
      baseTone.stop(now + 1.3);
      harmonyTone.stop(now + 1.3);
      lfo.stop(now + 1.3);
    }
  };
}

function updateSoundToggle(isPlaying) {
  if (!soundToggle || !soundToggleLabel) {
    return;
  }

  const copy = getCopy();

  soundToggle.setAttribute("aria-pressed", String(isPlaying));
  soundToggleLabel.textContent = isPlaying ? copy.soundOn : copy.ambientSound;
}

async function toggleAmbientSound() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass || !soundToggle) {
    return;
  }

  soundToggle.disabled = true;

  try {
    if (!ambientContext) {
      ambientContext = new AudioContextClass();
    }

    if (ambientEngine) {
      ambientEngine.stop();
      ambientEngine = null;
      updateSoundToggle(false);
      window.setTimeout(() => {
        if (ambientContext && ambientContext.state === "running") {
          ambientContext.suspend();
        }
      }, 1400);
      return;
    }

    await ambientContext.resume();
    ambientEngine = createAmbientEngine(ambientContext);
    updateSoundToggle(true);
  } catch (error) {
    console.error("Unable to toggle ambient sound", error);
  } finally {
    soundToggle.disabled = false;
  }
}

if (soundToggle) {
  updateSoundToggle(false);
  soundToggle.addEventListener("click", toggleAmbientSound);
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.langChoice || "en");
  });
});

applyLanguage(detectInitialLanguage());

const heroSection = document.querySelector(".hero");
if (heroSection) {
  heroSection.classList.add("in-view");
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -10% 0px"
  }
);

reveals.forEach((element) => revealObserver.observe(element));

updateCountdown();
window.setInterval(updateCountdown, 1000);