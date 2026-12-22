// Firebase প্রজেক্ট (beton-aeea4) কনফিগ
const firebaseConfig = {
  apiKey: "AIzaSyCw6KVrTzryz7rMfAtRkBIrJNIAvppUUTE",
  authDomain: "beton-aeea4.firebaseapp.com",
  projectId: "beton-aeea4",
  storageBucket: "beton-aeea4.firebasestorage.app",
  messagingSenderId: "1066665171911",
  appId: "1:1066665171911:web:76fc3191d56a700ae357e2",
  measurementId: "G-CQZ9HDEY3C"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

try {
  db.enablePersistence({ synchronizeTabs: true }).catch(() => {});
} catch (e) {}

try {
  auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
} catch (e) {}

if (window.location.protocol === "file:" || window.location.protocol === "content:") {
  const warnBox = document.getElementById("fileWarnBox");
  warnBox.innerHTML = "ফাইল ম্যানেজার থেকে খুললে Firebase লগইন আটকে যেতে পারে। ফোল্ডারটি <b>Netlify Drop</b>-এ আপলোড করে লিংক থেকে ওপেন করুন।";
  warnBox.style.display = "block";
}

// কনস্ট্যান্টস ও ভাষা
const APP_VERSION = 2; // ভবিষ্যতে নতুন APK বানালে এটি বাড়িয়ে 2, 3 করবেন
const MONTH_BN = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
const MONTH_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTH_SHORT = ["জানু", "ফেব্রু", "মার্চ", "এপ্রি", "মে", "জুন", "জুলা", "আগ", "সেপ্টে", "অক্টো", "নভে", "ডিসে"];
const MONTH_SHORT_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY_BN = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"];
const DAY_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const FIXED_BD_HOLIDAYS = {
  "02-21": "শহীদ দিবস",
  "03-26": "স্বাধীনতা দিবস",
  "04-14": "বাংলা নববর্ষ",
  "05-01": "মে দিবস",
  "12-16": "বিজয় দিবস",
  "12-25": "বড়দিন"
};
const FIXED_BD_HOLIDAYS_EN = {
  "02-21": "Shaheed Day",
  "03-26": "Independence Day",
  "04-14": "Pohela Boishakh",
  "05-01": "May Day",
  "12-16": "Victory Day",
  "12-25": "Christmas Day"
};

const DEFAULT_VARIABLE_HOLIDAYS = {
  "2026-03-20": "ঈদুল ফিতর ছুটি",
  "2026-03-21": "ঈদুল ফিতর",
  "2026-03-22": "ঈদুল ফিতর ছুটি",
  "2026-05-27": "ঈদুল আযহা ছুটি",
  "2026-05-28": "ঈদুল আযহা",
  "2026-05-29": "ঈদুল আযহা ছুটি",
  "2026-08-26": "ঈদে মিলাদুন্নবী",
  "2026-10-20": "বিজয়া দশমী",
  "2027-03-10": "ঈদুল ফিতর ছুটি",
  "2027-03-11": "ঈদুল ফিতর",
  "2027-03-12": "ঈদুল ফিতর ছুটি",
  "2027-05-17": "ঈদুল আযহা ছুটি",
  "2027-05-18": "ঈদুল আযহা",
  "2027-05-19": "ঈদুল আযহা ছুটি"
};
const DEFAULT_VARIABLE_HOLIDAYS_EN = {
  "2026-03-20": "Eid-ul-Fitr Holiday",
  "2026-03-21": "Eid-ul-Fitr",
  "2026-03-22": "Eid-ul-Fitr Holiday",
  "2026-05-27": "Eid-ul-Adha Holiday",
  "2026-05-28": "Eid-ul-Adha",
  "2026-05-29": "Eid-ul-Adha Holiday",
  "2026-08-26": "Eid-e-Miladunnabi",
  "2026-10-20": "Bijoya Dashami",
  "2027-03-10": "Eid-ul-Fitr Holiday",
  "2027-03-11": "Eid-ul-Fitr",
  "2027-03-12": "Eid-ul-Fitr Holiday",
  "2027-05-17": "Eid-ul-Adha Holiday",
  "2027-05-18": "Eid-ul-Adha",
  "2027-05-19": "Eid-ul-Adha Holiday"
};

let currentLang = localStorage.getItem("beton_app_lang") === "en" ? "en" : "bn";
const getMonths = () => currentLang === "en" ? MONTH_EN : MONTH_BN;
const getMonthsShort = () => currentLang === "en" ? MONTH_SHORT_EN : MONTH_SHORT;
const getDays = () => currentLang === "en" ? DAY_EN : DAY_BN;

const I18N = {
  bn: {
    pageTitle: "বেতন — ডিউটি ও ওভারটাইম",
    appName: "বেতন ট্র্যাকার",
    authSub: "ডিউটি ও ওভারটাইমের স্মার্ট হিসাব",
    todayPrefix: "আজ",
    todayTag: "আজ",
    loginTab: "লগইন",
    registerTab: "নতুন অ্যাকাউন্ট",
    loginBtn: "লগইন করুন",
    registerBtn: "অ্যাকাউন্ট তৈরি করুন",
    forgotBtn: "পাসওয়ার্ড ভুলে গেছেন?",
    waitBtn: "অপেক্ষা করুন...",
    phName: "আপনার পূর্ণ নাম *",
    phPhone: "WhatsApp নম্বর *",
    phEmail: "ইমেইল ঠিকানা *",
    phPass: "পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর) *",
    phCompany: "কোম্পানির নাম *",
    phId: "আইডি নম্বর *",
    phDept: "বিভাগ (Department) *",
    phDesig: "পদবি (Designation) *",
    phCycleDay: "মাস শুরুর তারিখ (১–৩১) *",
    phSalary: "মূল বেতন (৳) *",
    phEid: "ঈদ বোনাস (৳) *",
    phOtRate: "ওটি রেট/ঘণ্টা (৳) *",
    phNightAllow: "রাতের ভাতা (৳) *",
    phAttBonus: "হাজিরা বোনাস (৳) *",
    lblAttBonus: "হাজিরা বোনাস (৳)",
    optWeekendPh: "সাপ্তাহিক ছুটি *",
    optFri: "শুক্রবার",
    optSat: "শনিবার",
    optFriSat: "শুক্র ও শনিবার",
    optSalTypePh: "বেতনের ধরন *",
    optMonthly: "মাসিক ফিক্সড",
    optDaily: "দিনমজুর / দৈনিক",
    saving: "সেভ হচ্ছে...",
    offline: "লোকাল সেভ (অফলাইন)",
    synced: "ক্লাউডে সেভ আছে",
    monthlyIncome: "মাসিক আয়",
    earnedIncome: "অর্জিত আয়",
    dutyEntry: "ডিউটি এন্ট্রি",
    workDuty: "কাজের ডিউটি",
    otCalc: "ওভারটাইম হিসাব",
    nightAllow: "নাইট ভাতা",
    extraAllow: "অতিরিক্ত ভাতা",
    monthHolidays: "মাসের ছুটি",
    holSub: "সাপ্তাহিক ও সরকারি ছুটি",
    noMoreHol: "আর কোনো ছুটি নেই",
    nextHol: "পরবর্তী",
    filterAll: "সব দিন",
    filterDuty: "ডিউটি",
    filterOt: "ওটি",
    filterHol: "ছুটি",
    noData: "কোনো তথ্য নেই।",
    payslipTitle: "মাসিক বেতন স্লিপ",
    otLabel: "ওভারটাইম",
    hrShort: "ঘঃ",
    nightAndAllow: "নাইট ও ভাতা",
    baseSalary: "মূল বেতন",
    attBonus: "হাজিরা বোনাস",
    eidBonus: "ঈদ বোনাস",
    applyEidBtn: "+ ঈদ",
    totalPayable: "মোট প্রাপ্য",
    clearMonth: "মাসের ডেটা মুছুন",
    clearMonthSub: "সব এন্ট্রি রিসেট করুন",
    holidayList: "ছুটির তালিকা",
    totalHolidays: "মোট ছুটি",
    daysUnit: "দিন",
    profileSettings: "প্রোফাইল ও সেটিংস",
    workHistory: "কাজের হিস্ট্রি",
    workHistorySub: "মোট আয় ও ডিউটি রেকর্ড",
    langTitle: "ভাষা / Language",
    langSub: "অ্যাপের ভাষা পরিবর্তন করুন",
    logout: "লগআউট",
    navHome: "হোম",
    navSheet: "শিট",
    navSalary: "বেতন",
    navProfile: "প্রোফাইল",
    date: "তারিখ",
    inTime: "ইন টাইম",
    outTime: "আউট টাইম",
    otHours: "ওভারটাইম (ঘণ্টা)",
    nightAllowInput: "নাইট ভাতা (৳)",
    delete: "মুছুন",
    cancel: "বাতিল",
    save: "সেভ করুন",
    close: "বন্ধ করুন",
    addCustomHol: "নতুন ছুটি যোগ করুন",
    holName: "ছুটির নাম",
    holPlaceholder: "যেমন: ঈদের ছুটি",
    addHolBtn: "ছুটি যোগ করুন",
    settingsTitle: "সেটিংস",
    lblCompany: "কোম্পানির নাম",
    lblAddress: "ঠিকানা",
    lblName: "আপনার নাম",
    lblId: "আইডি নম্বর",
    lblDept: "বিভাগ",
    lblDesig: "পদবি",
    lblCycleDay: "মাস শুরুর তারিখ (১–৩১)",
    lblWeekend: "সাপ্তাহিক ছুটি",
    lblSalaryType: "বেতনের ধরন",
    lblSalary: "মূল বেতন (৳)",
    lblEid: "ঈদ বোনাস (৳)",
    lblOtRate: "ওটি রেট (৳/ঘণ্টা)",
    lblNightAllow: "রাতের ভাতা (৳)",
    lblDutyHrs: "দৈনিক ডিউটি (ঘণ্টা)",
    selectTitle: "নির্বাচন করুন",
    selectPlaceholder: "-- নির্বাচন করুন --",
    pickTime: "সময় নির্বাচন করুন",
    setBtn: "সেট করুন",
    confirmTitle: "নিশ্চিত করুন",
    confirmDeleteBtn: "হ্যাঁ, মুছুন",
    pickDate: "তারিখ নির্বাচন করুন",
    pickDatePh: "তারিখ বাছুন",
    lifetimeHistoryTitle: "আজীবন কাজের হিস্ট্রি",
    totalIncome: "মোট আয়",
    totalDuty: "মোট ডিউটি",
    totalOt: "মোট ওভারটাইম",
    otIncome: "ওভারটাইম আয়",
    totalAllow: "মোট ভাতা",
    monthlyRecord: "মাসিক রেকর্ড",
    leaveTag: "ছুটি",
    weekendLabel: "সাপ্তাহিক ছুটি",
    weeklyLabel: "সাপ্তাহিক",
    noHolInMonth: "এই মাসে কোনো ছুটি নেই।",
    loadingCalc: "হিসাব লোড হচ্ছে...",
    noHistoryYet: "এখনো কোনো মাসের হিসাব শুরু হয়নি।",
    completed: "সম্পূর্ণ",
    yrUnit: "বছর",
    moUnit: "মাস",
    hrUnit: "ঘণ্টা",
    salaryWord: "বেতন",
    otWord: "ওটি",
    dayShort: "দিন",
    deductPrefix: "অনুপস্থিতি কর্তন",
    totalDutyPrefix: "মোট কাজের ডিউটি",
    totalOtPrefix: "মোট ওটি",
    shiftWord: "Shift",
    updTitle: "নতুন আপডেট!",
    updDefaultMsg: "অ্যাপটির নতুন ভার্সন এসেছে। নতুন সুবিধা পেতে এখনই আপডেট করুন।",
    updLater: "পরে করব",
    updNow: "আপডেট করুন",
    barSuffix: "বার"
  },
  en: {
    pageTitle: "Beton — Duty & Overtime",
    appName: "Beton Tracker",
    authSub: "Smart Duty & Overtime Tracker",
    todayPrefix: "Today",
    todayTag: "Today",
    loginTab: "Login",
    registerTab: "Sign Up",
    loginBtn: "Login",
    registerBtn: "Create Account",
    forgotBtn: "Forgot Password?",
    waitBtn: "Please wait...",
    phName: "Full Name *",
    phPhone: "WhatsApp Number *",
    phEmail: "Email Address *",
    phPass: "Password (min 6 chars) *",
    phCompany: "Company Name *",
    phId: "Employee ID *",
    phDept: "Department *",
    phDesig: "Designation *",
    phCycleDay: "Cycle Start Day (1–31) *",
    phSalary: "Basic Salary (৳) *",
    phEid: "Eid Bonus (৳) *",
    phOtRate: "OT Rate/Hr (৳) *",
    phNightAllow: "Night Allowance (৳) *",
    phAttBonus: "Attendance Bonus (৳) *",
    lblAttBonus: "Attendance Bonus (৳)",
    optWeekendPh: "Weekly Holiday *",
    optFri: "Friday",
    optSat: "Saturday",
    optFriSat: "Fri & Sat",
    optSalTypePh: "Salary Type *",
    optMonthly: "Monthly Fixed",
    optDaily: "Daily / Work-day Based",
    saving: "Saving...",
    offline: "Saved locally (Offline)",
    synced: "Synced to cloud",
    monthlyIncome: "Monthly Income",
    earnedIncome: "Earned Income",
    dutyEntry: "Duty Entry",
    workDuty: "Work Duty",
    otCalc: "Overtime",
    nightAllow: "Night Allowance",
    extraAllow: "Extra Allowance",
    monthHolidays: "Month Holidays",
    holSub: "Weekly & Public Holidays",
    noMoreHol: "No more holidays",
    nextHol: "Next",
    filterAll: "All",
    filterDuty: "Duty",
    filterOt: "OT",
    filterHol: "Holiday",
    noData: "No records found.",
    payslipTitle: "Monthly Payslip",
    otLabel: "Overtime",
    hrShort: "hr",
    nightAndAllow: "Night & Allowance",
    baseSalary: "Basic Salary",
    attBonus: "Attendance Bonus",
    eidBonus: "Eid Bonus",
    applyEidBtn: "+ Eid",
    totalPayable: "Total Payable",
    clearMonth: "Clear Month Data",
    clearMonthSub: "Reset all entries for this month",
    holidayList: "Holiday List",
    totalHolidays: "Total holidays",
    daysUnit: "days",
    profileSettings: "Profile & Settings",
    workHistory: "Work History",
    workHistorySub: "Lifetime income & duty record",
    langTitle: "Language / ভাষা",
    langSub: "Switch app language",
    logout: "Logout",
    navHome: "Home",
    navSheet: "Sheet",
    navSalary: "Salary",
    navProfile: "Profile",
    date: "Date",
    inTime: "In Time",
    outTime: "Out Time",
    otHours: "Overtime (Hours)",
    nightAllowInput: "Night Allowance (৳)",
    delete: "Delete",
    cancel: "Cancel",
    save: "Save",
    close: "Close",
    addCustomHol: "Add Custom Holiday",
    holName: "Holiday Name",
    holPlaceholder: "e.g. Special Holiday",
    addHolBtn: "Add Holiday",
    settingsTitle: "Settings",
    lblCompany: "Company Name",
    lblAddress: "Address",
    lblName: "Your Name",
    lblId: "Employee ID",
    lblDept: "Department",
    lblDesig: "Designation",
    lblCycleDay: "Cycle Start Day (1–31)",
    lblWeekend: "Weekly Holiday",
    lblSalaryType: "Salary Type",
    lblSalary: "Basic Salary (৳)",
    lblEid: "Eid Bonus (৳)",
    lblOtRate: "OT Rate (৳/hr)",
    lblNightAllow: "Night Allowance (৳)",
    lblDutyHrs: "Daily Duty (Hours)",
    selectTitle: "Select",
    selectPlaceholder: "-- Select --",
    pickTime: "Select Time",
    setBtn: "Set",
    confirmTitle: "Confirm",
    confirmDeleteBtn: "Yes, Delete",
    pickDate: "Select Date",
    pickDatePh: "Pick Date",
    lifetimeHistoryTitle: "Lifetime Work History",
    totalIncome: "Total Income",
    totalDuty: "Total Duty",
    totalOt: "Total Overtime",
    otIncome: "Overtime Income",
    totalAllow: "Total Allowance",
    monthlyRecord: "Monthly Records",
    leaveTag: "Leave",
    weekendLabel: "Weekend",
    weeklyLabel: "Weekly",
    noHolInMonth: "No holidays this month.",
    loadingCalc: "Loading...",
    noHistoryYet: "No monthly records yet.",
    completed: "Complete",
    yrUnit: "yr",
    moUnit: "mo",
    hrUnit: "hr",
    salaryWord: "Salary",
    otWord: "OT",
    dayShort: "d",
    deductPrefix: "Absence Deduction",
    totalDutyPrefix: "Total Duty",
    totalOtPrefix: "Total OT",
    shiftWord: "Shift",
    updTitle: "New Update!",
    updDefaultMsg: "A new version is available. Update now to get the latest features.",
    updLater: "Later",
    updNow: "Update Now",
    barSuffix: ""
  
  }
};

const t = (key) => (I18N[currentLang] && I18N[currentLang][key] !== undefined) ? I18N[currentLang][key] : (I18N.bn[key] ?? key);

const DEFAULT_SETTINGS = {
  company: "",
  address: "",
  name: "",
  phone: "",
  dept: "",
  empId: "",
  desig: "",
  salaryType: "monthly",
  weekendDays: "5",
  baseSalary: 0,
  attBonus: 0,
  eidBonus: 0,
  otRate: 0,
  nightAllow: 0,
  genDutyHrs: 8,
  shiftDutyHrs: 8
};

let authMode = "login";
let currentUser = null;
let userSettings = { ...DEFAULT_SETTINGS };
let customHolidays = {};
let removedHolidays = {};
let monthsCache = {};
let cloudAvailable = true;
let quickSelectedShift = "";
let activeFilter = "all";

let currentYear = new Date().getFullYear();
let currentMonth = new Date().getMonth();

// হেল্পার
const pad2 = (n) => String(n).padStart(2, "0");
const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
const formatDateShort = (d) => `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}.${String(d.getFullYear()).slice(-2)}`;
const formatISO = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const getCycleKey = (y, m) => `${y}-${pad2(m)}`;

function withTimeout(promise, ms = 12000) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject({ code: "app/timeout" }), ms))
  ]);
}

function getTodayText() {
  const d = new Date();
  return `${d.getDate()} ${getMonths()[d.getMonth()]} ${d.getFullYear()}, ${getDays()[d.getDay()]}${t("barSuffix")}`;
}
document.getElementById("welcomeTodayPill").textContent = `${t("todayPrefix")}: ${getTodayText()}`;

function showToast(msg, type = "info") {
  const box = document.getElementById("toastContainer");
  box.innerHTML = ""; // আগের জমে থাকা মেসেজ সাথে সাথে পরিষ্কার করে দেবে
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2500);
}

function setSyncStatus(state) {
  const dot = document.getElementById("syncDot");
  if (!dot) return;
  dot.className = "sync-dot";
  if (state === "saving") {
    dot.classList.add("saving");
    dot.title = t("saving");
  } else if (state === "offline") {
    dot.classList.add("offline");
    dot.title = t("offline");
  } else {
    dot.title = t("synced");
  }
}
function localBackupKey() {
  return currentUser ? `beton_fb_cache_${currentUser.uid}` : "beton_fb_guest";
}

function saveLocalCache(customTime) {
  try {
    localStorage.setItem(localBackupKey(), JSON.stringify({
      settings: userSettings,
      customHolidays,
      removedHolidays,
      months: monthsCache,
      updatedAt: customTime || new Date().toISOString()
    }));
  } catch (e) {}
}

function loadLocalCache() {
  try {
    const raw = localStorage.getItem(localBackupKey());
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

// ==================== ট্যাব নেভিগেশন ====================
function switchTab(tabName) {
  document.querySelectorAll(".tab-view").forEach(v => v.classList.remove("active"));
  document.getElementById(`tab${tabName}`).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
});

document.getElementById("btnTopCycle").addEventListener("click", () => switchTab("Sheet"));
document.getElementById("btnJumpSheet").addEventListener("click", () => switchTab("Sheet"));

// ==================== AUTH EVENTS ====================
function showAuthError(msg) {
  const box = document.getElementById("authError");
  box.textContent = msg;
  box.style.display = msg ? "block" : "none";
}




      function translateAuthError(err) {
  const code = err.code || "";
  const en = currentLang === "en";
  if (code === "app/timeout") return en ? "Connection timed out. Check internet." : "সার্ভারের সাথে সংযোগ হচ্ছে না। ইন্টারনেট দেখুন।";
  if (code.includes("operation-not-allowed")) return en ? "Email/Password login is disabled in Firebase." : "Firebase Console থেকে Email/Password লগইন চালু করা হয়নি!";
  if (code.includes("network-request-failed")) return en ? "No internet connection." : "ইন্টারনেট সংযোগ নেই।";
  if (code.includes("unauthorized-domain")) return en ? "Domain not authorized in Firebase." : "ডোমেইনটি Firebase Authorized domains-এ যোগ করা হয়নি।";
  if (code.includes("wrong-password") || code.includes("invalid-credential")) return en ? "Wrong email or password." : "ইমেইল বা পাসওয়ার্ড ভুল হয়েছে।";
  if (code.includes("user-not-found")) return en ? "No account found with this email." : "এই ইমেইলে কোনো অ্যাকাউন্ট নেই। নতুন অ্যাকাউন্ট খুলুন।";
  if (code.includes("email-already-in-use")) return en ? "Email is already registered." : "এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা আছে।";
  if (code.includes("weak-password")) return en ? "Password must be at least 6 characters." : "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।";
  return `${err.message || (en ? "Something went wrong, try again." : "সমস্যা হয়েছে, আবার চেষ্টা করুন।")}`;
}

document.getElementById("tabLogin").addEventListener("click", () => switchAuthMode("login"));
document.getElementById("tabRegister").addEventListener("click", () => switchAuthMode("register"));

function switchAuthMode(mode) {
  authMode = mode;
  document.getElementById("tabLogin").classList.toggle("active", mode === "login");
  document.getElementById("tabRegister").classList.toggle("active", mode === "register");
  document.getElementById("authSubmitBtn").textContent = mode === "login" ? t("loginBtn") : t("registerBtn");
  document.getElementById("forgotWrap").style.display = mode === "login" ? "block" : "none";

  const regFields = document.querySelectorAll(".reg-only");
  regFields.forEach(el => el.style.display = (mode === "register" ? "block" : "none"));

  showAuthError("");
}

document.getElementById("authForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  showAuthError("");
  const email = document.getElementById("authEmail").value.trim();
  const pass = document.getElementById("authPassword").value;
  const btn = document.getElementById("authSubmitBtn");
  if (!email || !email.includes("@")) {
    showAuthError(currentLang === "en" ? "Enter a valid email address." : "সঠিক ইমেইল ঠিকানা লিখুন।");
    return;
  }
  if (pass.length < 6) {
    showAuthError(currentLang === "en" ? "Password must be at least 6 characters." : "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।");
    return;
  }
if (authMode === "register") {
    const name = document.getElementById("regName").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const company = document.getElementById("regCompany").value.trim();
    const id = document.getElementById("regId").value.trim();
    const dept = document.getElementById("regDept").value.trim();
    const desig = document.getElementById("regDesig").value.trim();
    const cycleDay = document.getElementById("regCycleDay").value.trim();
    const weekend = document.getElementById("regWeekend").value;
    const salType = document.getElementById("regSalaryType").value;
    const salaryStr = document.getElementById("regSalary").value.trim();
    const eidStr = document.getElementById("regEid").value.trim();
    const otRateStr = document.getElementById("regOtRate").value.trim();
    const nightAllowStr = document.getElementById("regNightAllow").value.trim();
    const attBonusStr = document.getElementById("regAttBonus").value.trim();

    if (!name || !phone || !company || !id || !dept || !desig || !cycleDay || !weekend || !salType || salaryStr === "" || eidStr === "" || otRateStr === "" || nightAllowStr === "" || attBonusStr === "") {
      showAuthError(currentLang === "en" ? "Please fill in all fields (enter 0 if none)." : "দয়া করে ফর্মের সব ঘর পূরণ করুন (কোনোটি না থাকলে 0 লিখুন)।");
      document.getElementById("authError").scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    const cycleNum = parseInt(cycleDay, 10);
    if (isNaN(cycleNum) || cycleNum < 1 || cycleNum > 31) {
      showAuthError(currentLang === "en" ? "Cycle start day must be between 1 and 31." : "মাস শুরুর তারিখ ১ থেকে ৩১ এর মধ্যে হতে হবে।");
      document.getElementById("authError").scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }
  }

  btn.disabled = true;
  btn.textContent = t("waitBtn");
  try {
    if (authMode === "login") {
      await withTimeout(auth.signInWithEmailAndPassword(email, pass));
      showToast(currentLang === "en" ? "Logged in successfully!" : "সফলভাবে লগইন হয়েছে!", "success");
    } else {
      await withTimeout(auth.createUserWithEmailAndPassword(email, pass));
      const dutyHrsInput = document.getElementById("regDutyHrs");
      const dutyHoursVal = dutyHrsInput ? (parseFloat(dutyHrsInput.value) || 8) : 8;

      userSettings = {
        name: document.getElementById("regName").value.trim(),
        phone: document.getElementById("regPhone").value.trim(),
        company: document.getElementById("regCompany").value.trim(),
        address: "",
        empId: document.getElementById("regId").value.trim(),
        dept: document.getElementById("regDept").value.trim() || "Production",
        desig: document.getElementById("regDesig").value.trim() || "Staff",
        cycleStartDay: Math.min(31, Math.max(1, parseInt(document.getElementById("regCycleDay").value, 10) || 1)),
        salaryType: document.getElementById("regSalaryType").value || "monthly",
        weekendDays: document.getElementById("regWeekend").value || "5",
        baseSalary: parseFloat(document.getElementById("regSalary").value) || 0,
        attBonus: parseFloat(document.getElementById("regAttBonus").value) || 0,
        eidBonus: parseFloat(document.getElementById("regEid").value) || 0,
        otRate: parseFloat(document.getElementById("regOtRate").value) || 0,
        nightAllow: parseFloat(document.getElementById("regNightAllow").value) || 0,
        genDutyHrs: dutyHoursVal,
        shiftDutyHrs: dutyHoursVal
      };

      syncToPhoneCalendarCycle();
      const currentMonthKey = getCycleKey(currentYear, currentMonth);
      monthsCache[currentMonthKey] = {
        salary: userSettings.baseSalary,
        attBonus: 0,
        festBonus: 0,
        rows: {}
      };

      await saveProfileToCloud();
      await scheduleMonthSave(currentMonthKey);
      showToast(currentLang === "en" ? "Account created successfully!" : "নতুন অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে!", "success");
    }
  } catch (err) {
    showAuthError(translateAuthError(err));
  } finally {
    btn.disabled = false;
    btn.textContent = authMode === "login" ? t("loginBtn") : t("registerBtn");
  }
});

document.getElementById("btnForgot").addEventListener("click", async (e) => {
  e.preventDefault();
  const email = document.getElementById("authEmail").value.trim();
  if (!email) return showAuthError(currentLang === "en" ? "Enter your email first." : "আগে ইমেইল লিখুন।");
  try {
    await withTimeout(auth.sendPasswordResetEmail(email));
    showToast(currentLang === "en" ? "Password reset link sent!" : "পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে!", "success");
  } catch (err) {
    showAuthError(translateAuthError(err));
  }
});

document.getElementById("btnLogout").addEventListener("click", () => {
  auth.signOut();
  showToast(currentLang === "en" ? "Logged out." : "লগআউট সম্পন্ন হয়েছে।");
});

function getCycleStartDay() {
  const d = parseInt(userSettings.cycleStartDay, 10);
  if (d >= 1 && d <= 31) return d;
  return userSettings.cycleType === "1toEnd" ? 1 : 16;
}

function makeSafeDate(year, monthIndex, targetDay) {
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();
  return new Date(year, monthIndex, Math.min(targetDay, lastDay));
}

function syncToPhoneCalendarCycle() {
  const today = new Date();
  const startDay = getCycleStartDay();
  const thisMonthStart = makeSafeDate(today.getFullYear(), today.getMonth(), startDay);
  const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  if (todayOnly < thisMonthStart) {
    const prev = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    currentYear = prev.getFullYear();
    currentMonth = prev.getMonth();
  } else {
    currentYear = today.getFullYear();
    currentMonth = today.getMonth();
  }
}
auth.onAuthStateChanged(async (user) => {
  currentUser = user;
  const splash = document.getElementById("appSplash");

  if (user) {
    document.getElementById("accountScreen").style.display = "none";
    document.getElementById("appScreen").style.display = "block";
    switchTab("Home");

    try {
      const local = loadLocalCache();
      if (local && local.settings) {
        userSettings = { ...DEFAULT_SETTINGS, ...local.settings };
        customHolidays = local.customHolidays || {};
        removedHolidays = local.removedHolidays || {};
        monthsCache = local.months || {};
      }
    } catch (e) {
      console.warn("Local cache read error:", e);
    }

    syncToPhoneCalendarCycle();
    initSelectors();
    renderAll();

    // ডেটা স্ক্রিনে চলে এলেই স্প্ল্যাশ স্ক্রিন সাথে সাথে সরিয়ে দেওয়া হবে
    if (splash) splash.classList.add("hide");

    // ব্যাকগ্রাউন্ডে ক্লাউড সিঙ্ক চলবে
    try {
      await loadProfileFromCloud();
      syncToPhoneCalendarCycle();
      initSelectors();
      await loadMonthFromCloud(getCycleKey(currentYear, currentMonth));
      renderAll();
      if (!updateCheckedOnce) checkAppUpdate();
    } catch (err) {
      console.warn("Cloud sync error:", err);
    }
  } else {
    document.getElementById("accountScreen").style.display = "flex";
    document.getElementById("appScreen").style.display = "none";
    monthsCache = {};
    if (splash) splash.classList.add("hide");
  }
});

// ==================== FIRESTORE SYNC ====================
async function loadProfileFromCloud() {
  try {
    setSyncStatus("saving");
    const snap = await withTimeout(db.collection("users").doc(currentUser.uid).get(), 15000);
    const local = loadLocalCache();

    if (snap.exists) {
      const data = snap.data();
      if (data.blocked) {
        await auth.signOut();
        showToast(currentLang === "en" ? "Your account has been suspended by Admin." : "অ্যাডমিন আপনার অ্যাকাউন্টটি বন্ধ করেছেন।", "error");
        return;
      }
      const cloudTime = data.updatedAt ? new Date(data.updatedAt).getTime() : 0;
      const localTime = (local && local.updatedAt) ? new Date(local.updatedAt).getTime() : 0;

      // যদি ফোনের অফলাইন ডেটা ক্লাউডের চেয়ে নতুন হয়, তবে ফোনের ডেটাই ক্লাউডে পাঠাবে
      if (local && local.settings && localTime > cloudTime) {
        userSettings = { ...DEFAULT_SETTINGS, ...local.settings };
        customHolidays = local.customHolidays || {};
        removedHolidays = local.removedHolidays || {};
        await saveProfileToCloud();
      } else {
        const incoming = data.settings ? data.settings : data;
        userSettings = { ...DEFAULT_SETTINGS, ...incoming };
        customHolidays = data.customHolidays || {};
        removedHolidays = data.removedHolidays || {};
        saveLocalCache(data.updatedAt);
      }
    } else {
      await saveProfileToCloud();
    }
    cloudAvailable = true;
    setSyncStatus("synced");
  } catch (err) {
    console.warn("Load profile error:", err);
    cloudAvailable = false;
    setSyncStatus("offline");
  }
}

async function saveProfileToCloud() {
  const nowIso = new Date().toISOString();
  saveLocalCache(nowIso);
  if (!navigator.onLine) {
    cloudAvailable = false;
    setSyncStatus("offline");
    return false;
  }
  try {
    setSyncStatus("saving");
    await withTimeout(db.collection("users").doc(currentUser.uid).set({
      email: currentUser.email || "",
      settings: userSettings,
      customHolidays,
      removedHolidays,
      updatedAt: nowIso
    }, { merge: true }), 8000);
    cloudAvailable = true;
    setSyncStatus("synced");
    return true;
  } catch (err) {
    console.warn("Save profile error:", err);
    cloudAvailable = false;
    setSyncStatus("offline");
    return false;
  }
}

async function loadMonthFromCloud(key) {
  if (!monthsCache[key]) {
    monthsCache[key] = { salary: userSettings.baseSalary, attBonus: 0, festBonus: 0, rows: {} };
  }
  try {
    setSyncStatus("saving");
    const mSnap = await withTimeout(db.collection("users").doc(currentUser.uid).collection("months").doc(key).get(), 15000);
    if (mSnap.exists) {
      const cloudData = mSnap.data();
      const cloudTime = cloudData.updatedAt ? new Date(cloudData.updatedAt).getTime() : 0;
      const localTime = monthsCache[key].updatedAt ? new Date(monthsCache[key].updatedAt).getTime() : 0;

      if (localTime > cloudTime) {
        await db.collection("users").doc(currentUser.uid).collection("months").doc(key).set(monthsCache[key]);
      } else {
        monthsCache[key] = cloudData;
        saveLocalCache();
      }
    }
    cloudAvailable = true;
    setSyncStatus("synced");
  } catch (err) {
    console.warn("Load month error:", err);
    setSyncStatus("offline");
  }
}

let saveTimer = null;
function scheduleMonthSave(key) {
  monthsCache[key].updatedAt = new Date().toISOString();
  saveLocalCache();
  setSyncStatus("saving");
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      await db.collection("users").doc(currentUser.uid).collection("months").doc(key).set(monthsCache[key]);
      cloudAvailable = true;
      setSyncStatus("synced");
    } catch (err) {
      cloudAvailable = false;
      setSyncStatus("offline");
    }
  }, 450);
}

// ==================== ক্যালেন্ডার ও ছুটি ====================
function getHolidayInfo(dateObj) {
  const iso = formatISO(dateObj);
  const mmdd = `${pad2(dateObj.getMonth() + 1)}-${pad2(dateObj.getDate())}`;
  const fixedMap = currentLang === "en" ? FIXED_BD_HOLIDAYS_EN : FIXED_BD_HOLIDAYS;
  const varMap = currentLang === "en" ? DEFAULT_VARIABLE_HOLIDAYS_EN : DEFAULT_VARIABLE_HOLIDAYS;

  if (customHolidays[iso]) return { type: "public", name: customHolidays[iso], iso };
  if (!removedHolidays[iso]) {
    if (fixedMap[mmdd]) return { type: "public", name: fixedMap[mmdd], iso };
    if (varMap[iso]) return { type: "public", name: varMap[iso], iso };
  }

  const weekendDays = (userSettings.weekendDays || "5").split(",").map(Number);
  if (weekendDays.includes(dateObj.getDay())) {
    return { type: "weekend", name: `${t("weekendLabel")} (${getDays()[dateObj.getDay()]})`, iso };
  }
  return null;
}

function generateCycleDates(year, monthIndex) {
  const startDay = getCycleStartDay();
  const start = makeSafeDate(year, monthIndex, startDay);
  const nextStart = makeSafeDate(year, monthIndex + 1, startDay);
  const end = new Date(nextStart.getFullYear(), nextStart.getMonth(), nextStart.getDate() - 1);

  const dates = [];
  let cur = new Date(start);
  while (cur <= end) {
    dates.push(new Date(cur));
    cur.setDate(cur.getDate() + 1);
  }
  return dates;
}

function getCycleTitle(y, m) {
  const dates = generateCycleDates(y, m);
  if (dates.length === 0) return "";
  const first = dates[0];
  const last = dates[dates.length - 1];
  if (first.getDate() === 1 && first.getMonth() === last.getMonth()) {
    return `${getMonths()[first.getMonth()]} ${first.getFullYear()}`;
  }
  return `${getMonthsShort()[first.getMonth()]} ${first.getDate()}–${getMonthsShort()[last.getMonth()]} ${last.getDate()}`;
}

function initSelectors() {
  const ySel = document.getElementById("cycleYear");
  const mSel = document.getElementById("cycleMonth");
  ySel.innerHTML = "";
  mSel.innerHTML = "";

  for (let y = 2024; y <= 2032; y++) {
    const opt = document.createElement("option");
    opt.value = y;
    opt.textContent = `${y}`;
    if (y === currentYear) opt.selected = true;
    ySel.appendChild(opt);
  }

  const startDay = getCycleStartDay();
  const mShorts = getMonthsShort();
  getMonths().forEach((name, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    if (startDay === 1) {
      opt.textContent = name;
    } else {
      const startD = makeSafeDate(currentYear, idx, startDay);
      const nextStart = makeSafeDate(currentYear, idx + 1, startDay);
      const endD = new Date(nextStart.getFullYear(), nextStart.getMonth(), nextStart.getDate() - 1);
      opt.textContent = `${mShorts[startD.getMonth()]} ${startD.getDate()} – ${mShorts[endD.getMonth()]} ${endD.getDate()}`;
    }
    if (idx === currentMonth) opt.selected = true;
    mSel.appendChild(opt);
  });
  syncAllCustomSelects();
}


document.getElementById("cycleYear").addEventListener("change", async (e) => {
  currentYear = parseInt(e.target.value, 10);
  await loadMonthFromCloud(getCycleKey(currentYear, currentMonth));
  renderAll();
});
document.getElementById("cycleMonth").addEventListener("change", async (e) => {
  currentMonth = parseInt(e.target.value, 10);
  await loadMonthFromCloud(getCycleKey(currentYear, currentMonth));
  renderAll();
});
document.getElementById("btnPrevMonth").addEventListener("click", async () => {
  currentMonth--;
  if (currentMonth < 0) { currentMonth = 11; currentYear--; }
  initSelectors();
  await loadMonthFromCloud(getCycleKey(currentYear, currentMonth));
  renderAll();
});
document.getElementById("btnNextMonth").addEventListener("click", async () => {
  currentMonth++;
  if (currentMonth > 11) { currentMonth = 0; currentYear++; }
  initSelectors();
  await loadMonthFromCloud(getCycleKey(currentYear, currentMonth));
  renderAll();
});


document.getElementById("sheetFilterPills").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-pill");
  if (!btn) return;
  activeFilter = btn.getAttribute("data-filter");
  document.querySelectorAll(".filter-pill").forEach(p => p.classList.toggle("active", p === btn));
  renderAll();
});

// ==================== রেন্ডার ও হিসাব ====================
function calculateOtHours(shift, inTime, outTime) {
  if (!inTime || !outTime || shift === "Leave" || shift === "") return 0;
  const [inH, inM] = inTime.split(":").map(Number);
  const [outH, outM] = outTime.split(":").map(Number);
  if (isNaN(inH) || isNaN(outH)) return 0;
  let start = inH * 60 + inM;
  let end = outH * 60 + outM;
  if (end < start) end += 24 * 60;
  const worked = (end - start) / 60;
  const std = shift === "G" ? Number(userSettings.genDutyHrs) : Number(userSettings.shiftDutyHrs);
  return worked > std ? round2(worked - std) : 0;
}
function computeMonthlyAttBonus(monthData, dates) {
  let totalWorkDays = 0;
  let workedWorkDays = 0;
  dates.forEach(d => {
    const hol = getHolidayInfo(d);
    if (!hol) {
      totalWorkDays++;
      const ds = formatDateShort(d);
      const r = (monthData.rows && monthData.rows[ds]) || {};
      const isDuty = ["G", "A", "B", "C"].includes(r.shift) || (r.shift !== "Leave" && Boolean(r.inTime) && Boolean(r.outTime));
      if (isDuty) workedWorkDays++;
    }
  });
  const targetBonus = Number(userSettings.attBonus) || 0;
  const isFull = totalWorkDays > 0 && workedWorkDays === totalWorkDays;
  const effective = monthData.attBonusManual ? (Number(monthData.attBonus) || 0) : (isFull ? targetBonus : 0);
  return { totalWorkDays, workedWorkDays, isFull, targetBonus, effective };
}


    function renderAll() {
  const s = userSettings;
  const key = getCycleKey(currentYear, currentMonth);
  if (!monthsCache[key]) {
    monthsCache[key] = { salary: s.baseSalary, attBonus: 0, festBonus: 0, rows: {} };
  } else if (monthsCache[key].salary === undefined || monthsCache[key].salary === null || (!monthsCache[key].salaryManual && Number(monthsCache[key].salary) === 0 && Number(s.baseSalary) > 0)) {
    monthsCache[key].salary = s.baseSalary;
  }
  const monthData = monthsCache[key];
  const dates = generateCycleDates(currentYear, currentMonth);
  const otRate = Number(s.otRate) || 0;
  const today = new Date();
  const todayShort = formatDateShort(today);
  const daysArr = getDays();
  const mShorts = getMonthsShort();

  document.getElementById("topUserName").textContent = s.name || t("appName");
  document.getElementById("topCycleLabel").textContent = getCycleTitle(currentYear, currentMonth);
  document.getElementById("homeTodayDay").textContent = `${daysArr[today.getDay()]}${t("barSuffix")}`;
  document.getElementById("homeTodayDate").textContent = `${today.getDate()} ${mShorts[today.getMonth()]}`;

  const userPhoto = localStorage.getItem(`local_avatar_${currentUser ? currentUser.uid : 'guest'}`);
  const avatarEl = document.getElementById("profAvatar");
  const topAvatarEl = document.getElementById("topMiniAvatar");
  if (userPhoto) {
    avatarEl.innerHTML = `<img src="${userPhoto}" alt="Profile" />`;
    if (topAvatarEl) topAvatarEl.innerHTML = `<img src="${userPhoto}" alt="Profile" />`;
  } else {
    const initial = (s.name || "U").charAt(0).toUpperCase();
    avatarEl.textContent = initial;
    if (topAvatarEl) topAvatarEl.textContent = initial;
  }
  document.getElementById("profName").textContent = s.name;
  document.getElementById("profDesig").textContent = `${s.desig} • ${s.dept}`;
  document.getElementById("profCompany").textContent = s.company;
  document.getElementById("profId").textContent = s.empId;
  document.getElementById("profEmail").textContent = currentUser ? currentUser.email : "-";
  document.getElementById("profRatesSummary").textContent = `${t("salaryWord")} ${s.baseSalary}৳ • ${t("otWord")} ${s.otRate}৳/${t("hrShort")}`;

  const listEl = document.getElementById("dayCardsList");
  listEl.innerHTML = "";
  let dutyDays = 0, workedWithTime = 0, totalOtHr = 0, totalOtAmt = 0, totalAllow = 0, holidayCount = 0;
  let nextHolidayText = t("noMoreHol");
  let foundNextHol = false;

  dates.forEach((d) => {
    const ds = formatDateShort(d);
    const hol = getHolidayInfo(d);
    if (hol) {
      holidayCount++;
      if (!foundNextHol && d >= new Date(today.getFullYear(), today.getMonth(), today.getDate())) {
        nextHolidayText = `${t("nextHol")}: ${d.getDate()} ${mShorts[d.getMonth()]} (${hol.name})`;
        foundNextHol = true;
      }
    }

    const row = (monthData.rows && monthData.rows[ds]) || { shift: "", inTime: "", outTime: "", otHr: 0, allow: 0, reason: "" };
    const isDuty = ["G", "A", "B", "C"].includes(row.shift) || (row.shift !== "Leave" && Boolean(row.inTime) && Boolean(row.outTime));
    const hr = Number(row.otHr) || 0;
    const amt = round2(hr * otRate);
    const alw = Number(row.allow) || 0;

    if (isDuty) dutyDays++;
    if (row.shift !== "Leave" && row.inTime && row.outTime) workedWithTime++;
    totalOtHr += hr;
    totalOtAmt += amt;
    totalAllow += alw;

    if (activeFilter === "duty" && !isDuty) return;
    if (activeFilter === "ot" && hr <= 0) return;
    if (activeFilter === "holiday" && !hol && row.shift !== "Leave") return;

    const card = document.createElement("div");
    card.className = "day-card";
    if (ds === todayShort) card.classList.add("today-card");
    else if (isDuty) card.classList.add("duty-card");
    else if (hol) card.classList.add("holiday-card");

    let tagsHtml = "";
    if (ds === todayShort) tagsHtml += `<span class="mini-tag tag-today">${t("todayTag")}</span>`;
    if (row.shift === "C") tagsHtml += `<span class="mini-tag tag-shift-c">Shift C</span>`;
    else if (row.shift === "Leave") tagsHtml += `<span class="mini-tag tag-leave">${t("leaveTag")}</span>`;
    else if (row.shift) tagsHtml += `<span class="mini-tag tag-shift">Shift ${row.shift}</span>`;
    if (hol) tagsHtml += `<span class="mini-tag tag-hol">${hol.name}</span>`;

    const timeLine = (row.inTime || row.outTime)
      ? `${row.inTime || "--:--"} – ${row.outTime || "--:--"}${row.reason ? " • " + row.reason : ""}`
      : "";

    card.innerHTML = `
      <div class="day-card-left">
        <div class="date-bubble">
          <strong>${pad2(d.getDate())}</strong>
          <span>${daysArr[d.getDay()]}</span>
        </div>
        <div class="day-mid">
          <h4>${mShorts[d.getMonth()]} ${d.getFullYear()} ${tagsHtml}</h4>
          ${timeLine ? `<p>${timeLine}</p>` : ""}
        </div>
      </div>
      <div class="day-right">
        <strong>${amt > 0 ? amt.toFixed(2) + " ৳" : (alw > 0 ? alw + " ৳" : "—")}</strong>
        <span>${hr > 0 ? `${hr} ${t("hrShort")} OT` : (alw > 0 ? t("nightAllow") : "")}</span>
      </div>
    `;

    card.addEventListener("click", () => openQuickEntryForDate(ds));
    listEl.appendChild(card);
  });

  if (listEl.children.length === 0) {
    listEl.innerHTML = `<div class="soft-card" style="padding:24px; text-align:center; color:var(--muted);">${t("noData")}</div>`;
  }

  totalOtHr = round2(totalOtHr);
  totalOtAmt = round2(totalOtAmt);
  totalAllow = round2(totalAllow);
const salary = Number(monthData.salary) || 0;
  const attInfo = computeMonthlyAttBonus(monthData, dates);
  const attBonus = attInfo.effective;
  const festBonus = Number(monthData.festBonus) || 0;
  const totalDays = dates.length || 1;
  const salType = s.salaryType || "monthly";
  const isWorkOnly = salType === "daily" || salType === "work_monthly";
  const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  let daysPassed = 0, paidDays = 0, missedDays = 0;

dates.forEach(d => {
    const dOnly = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const ds = formatDateShort(d);
    const r = (monthData.rows && monthData.rows[ds]) || {};
    const didWork = r.shift !== "Leave" && Boolean(r.inTime) && Boolean(r.outTime);

    if (didWork) paidDays++;
    if (dOnly <= todayOnly) {
      daysPassed++;
      if (!didWork && (dOnly < todayOnly || r.shift === "Leave")) missedDays++;
    }
  });

  let homeEarnedTotal = 0, grandTotal = 0, pct = 0;
  const balLbl = document.querySelector(".balance-lbl");
  const salBaseLbl = document.getElementById("salBaseLbl");
  const rowDeduct = document.getElementById("rowDeduction");

  if (isWorkOnly) {
    const perDay = salary / totalDays;
    const earnedSalary = round2(perDay * paidDays);
    const deduction = round2(perDay * missedDays);

    homeEarnedTotal = round2(earnedSalary + totalOtAmt + totalAllow + attBonus + festBonus);
    grandTotal = round2(Math.max(0, salary - deduction) + totalOtAmt + totalAllow + attBonus + festBonus);
    pct = Math.min(100, Math.round((paidDays / totalDays) * 100));

    if (balLbl) balLbl.textContent = `${t("earnedIncome")} (${paidDays}/${totalDays} ${t("daysUnit")})`;
    if (salBaseLbl) salBaseLbl.textContent = `${t("baseSalary")} (${round2(perDay)} ৳/${t("dayShort")})`;
    if (rowDeduct) {
      if (deduction > 0) {
        rowDeduct.style.display = "flex";
        document.getElementById("salDeductLbl").textContent = `${t("deductPrefix")} (${missedDays} ${t("daysUnit")})`;
        document.getElementById("salDeductAmt").textContent = `-${deduction.toFixed(2)} ৳`;
      } else {
        rowDeduct.style.display = "none";
      }
    }
  } else {
    grandTotal = round2(salary + totalOtAmt + totalAllow + attBonus + festBonus);
    const earnedSalary = round2((salary / totalDays) * daysPassed);
    homeEarnedTotal = round2(earnedSalary + totalOtAmt + totalAllow + attBonus + festBonus);
    pct = Math.min(100, Math.round((daysPassed / totalDays) * 100));

    if (balLbl) balLbl.textContent = `${t("earnedIncome")} (${daysPassed}/${totalDays} ${t("daysUnit")})`;
    if (salBaseLbl) salBaseLbl.textContent = t("baseSalary");
    if (rowDeduct) rowDeduct.style.display = "none";
  }

  document.getElementById("homeGrandTotal").textContent = homeEarnedTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  document.getElementById("homeMonthProgressBar").style.width = `${pct}%`;
  document.getElementById("homeMonthProgressPct").textContent = `${pct}%`;
  const showDutyCount = isWorkOnly ? workedWithTime : dutyDays;
  document.getElementById("homeDutySub").textContent = `${t("totalDutyPrefix")}: ${showDutyCount} ${t("daysUnit")}`;
  document.getElementById("homeDutyPill").textContent = `${showDutyCount}/${dates.length} ${t("daysUnit")}`;

  const otSub = document.getElementById("homeOtSub");
  if (otSub) otSub.textContent = `${t("totalOtPrefix")}: ${totalOtHr.toFixed(2)} ${t("hrUnit")} (${s.otRate} ৳/${t("hrUnit")})`;
  const otPill = document.getElementById("homeOtAmtPill");
  if (otPill) otPill.textContent = `${totalOtAmt.toFixed(2)} ৳`;

  document.getElementById("homeAllowPill").textContent = `${totalAllow.toFixed(2)} ৳`;
  document.getElementById("homeNextHolidaySub").textContent = nextHolidayText;

  document.getElementById("salCycleTitle").textContent = `${getCycleTitle(currentYear, currentMonth)} • ${s.name}`;
  document.getElementById("salOtHr").textContent = totalOtHr.toFixed(2);
  document.getElementById("salOtRate").textContent = s.otRate;
  document.getElementById("salOtAmt").textContent = `${totalOtAmt.toFixed(2)} ৳`;
  document.getElementById("salAllow").textContent = `${totalAllow.toFixed(2)} ৳`;
  document.getElementById("inpSalary").value = monthData.salary ?? s.baseSalary;
  document.getElementById("inpAttBonus").value = attBonus;
  const attLblEl = document.getElementById("inpAttBonus")?.previousElementSibling;
  if (attLblEl) {
    if (!monthData.attBonusManual && attInfo.targetBonus > 0) {
      attLblEl.textContent = attInfo.isFull
        ? `${t("attBonus")} (${attInfo.workedWorkDays}/${attInfo.totalWorkDays} ✓)`
        : `${t("attBonus")} (${attInfo.workedWorkDays}/${attInfo.totalWorkDays} ${t("dayShort")})`;
    } else {
      attLblEl.textContent = t("attBonus");
    }
  }
  document.getElementById("inpFestBonus").value = monthData.festBonus ?? 0;
  document.getElementById("salGrandTotal").textContent = `${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })} ৳`;

  document.getElementById("badgeHolidayCount").textContent = holidayCount;
}

// ==================== বেতন ও বোনাস ইনপুট ====================
function handleMonthlyExtrasChange(e) {
  const key = getCycleKey(currentYear, currentMonth);
  if (e && e.target && e.target.id === "inpSalary") {
    const rawSal = document.getElementById("inpSalary").value.trim();
    monthsCache[key].salaryManual = rawSal !== "";
    monthsCache[key].salary = parseFloat(rawSal) || 0;
  } else if (monthsCache[key].salary === undefined || monthsCache[key].salary === null) {
    monthsCache[key].salary = parseFloat(document.getElementById("inpSalary").value) || 0;
  }
  if (e && e.target && e.target.id === "inpAttBonus") {
    const raw = document.getElementById("inpAttBonus").value.trim();
    if (raw === "") {
      monthsCache[key].attBonusManual = false;
      monthsCache[key].attBonus = 0;
    } else {
      monthsCache[key].attBonusManual = true;
      monthsCache[key].attBonus = parseFloat(raw) || 0;
    }
  }
  monthsCache[key].festBonus = parseFloat(document.getElementById("inpFestBonus").value) || 0;
  scheduleMonthSave(key);
  renderAll();
}

document.getElementById("inpSalary").addEventListener("change", handleMonthlyExtrasChange);
document.getElementById("inpAttBonus").addEventListener("change", handleMonthlyExtrasChange);
document.getElementById("inpFestBonus").addEventListener("change", handleMonthlyExtrasChange);

document.getElementById("btnApplyEid").addEventListener("click", () => {
  document.getElementById("inpFestBonus").value = userSettings.eidBonus;
  handleMonthlyExtrasChange();
  showToast(currentLang === "en" ? "Eid bonus applied!" : "ঈদ বোনাস যোগ করা হয়েছে!", "success");
});

function showCustomConfirm(msg, onYes) {
  document.getElementById("confirmMessage").textContent = msg;
  const modal = document.getElementById("confirmModal");
  const yesBtn = document.getElementById("btnConfirmYes");
  const noBtn = document.getElementById("btnConfirmNo");

  const close = () => modal.classList.remove("open");
  noBtn.onclick = close;
  yesBtn.onclick = async () => {
    close();
    await onYes();
  };
  modal.classList.add("open");
}


  document.getElementById("btnClearMonth").addEventListener("click", () => {
  const msg = currentLang === "en"
    ? `Clear all data for ${getCycleTitle(currentYear, currentMonth)}?`
    : `আপনি কি নিশ্চিতভাবে ${getCycleTitle(currentYear, currentMonth)} মাসের সব ডেটা মুছতে চান?`;
  showCustomConfirm(msg, async () => {
    const key = getCycleKey(currentYear, currentMonth);
    monthsCache[key] = { salary: userSettings.baseSalary, attBonus: 0, festBonus: 0, rows: {} };
    saveLocalCache();
    if (cloudAvailable) {
      try { await db.collection("users").doc(currentUser.uid).collection("months").doc(key).delete(); } catch (e) {}
    }
    renderAll();
    showToast(currentLang === "en" ? "Month data cleared." : "এই মাসের ডেটা মুছে ফেলা হয়েছে।");
  });
});

function openQuickEntryForDate(targetDs = null) {
  const dates = generateCycleDates(currentYear, currentMonth);
  const qDate = document.getElementById("qDate");
  qDate.innerHTML = "";
  const todayStr = formatDateShort(new Date());
  const daysArr = getDays();

  dates.forEach(d => {
    const ds = formatDateShort(d);
    const hol = getHolidayInfo(d);
    const opt = document.createElement("option");
    opt.value = ds;
    opt.textContent = `${ds} (${daysArr[d.getDay()]}${t("barSuffix")})${hol ? " - " + hol.name : ""}`;
    if (targetDs ? ds === targetDs : ds === todayStr) opt.selected = true;
    qDate.appendChild(opt);
  });

  loadQuickDateFields(qDate.value);
  document.getElementById("quickModal").classList.add("open");
}

document.getElementById("btnBannerQuickEntry").addEventListener("click", () => openQuickEntryForDate());
document.getElementById("qDate").addEventListener("change", (e) => loadQuickDateFields(e.target.value));

function loadQuickDateFields(ds) {
  const key = getCycleKey(currentYear, currentMonth);
  const row = (monthsCache[key].rows && monthsCache[key].rows[ds]) || {};
  document.getElementById("qInTime").value = row.inTime || "";
  document.getElementById("qOutTime").value = row.outTime || "";
  document.getElementById("qOtHr").value = row.otHr || 0;
  document.getElementById("qAllow").value = row.allow || 0;
  const hasEntry = Boolean(row.inTime || row.outTime || row.shift || Number(row.otHr) > 0 || Number(row.allow) > 0);
  document.getElementById("btnDeleteQuick").style.display = hasEntry ? "inline-flex" : "none";
  syncAllCustomSelects();
  syncAllCustomTimePickers();
}



["qInTime", "qOutTime"].forEach(id => {
  document.getElementById(id).addEventListener("change", () => {
    const inT = document.getElementById("qInTime").value;
    const outT = document.getElementById("qOutTime").value;
    if (id === "qInTime" && inT) {
      const inH = parseInt(inT.split(":")[0], 10);
      if ((inH >= 20 || inH <= 4) && Number(userSettings.nightAllow) > 0 && !Number(document.getElementById("qAllow").value)) {
        document.getElementById("qAllow").value = Number(userSettings.nightAllow);
      }
    }
    if (inT && outT) {
      document.getElementById("qOtHr").value = calculateOtHours(quickSelectedShift, inT, outT);
    }
  });
});
document.getElementById("btnCloseQuick").addEventListener("click", () => {
  document.getElementById("quickModal").classList.remove("open");
});
document.getElementById("btnDeleteQuick").addEventListener("click", () => {
  const ds = document.getElementById("qDate").value;
  const msg = currentLang === "en" ? `Delete entry for ${ds}?` : `${ds} তারিখের এন্ট্রি মুছে ফেলতে চান?`;
  showCustomConfirm(msg, () => {
    const key = getCycleKey(currentYear, currentMonth);
    if (monthsCache[key] && monthsCache[key].rows && monthsCache[key].rows[ds]) {
      delete monthsCache[key].rows[ds];
      scheduleMonthSave(key);
    }
    document.getElementById("quickModal").classList.remove("open");
    renderAll();
    showToast(currentLang === "en" ? `Entry for ${ds} deleted.` : `${ds} তারিখের এন্ট্রি মুছে ফেলা হয়েছে।`);
  });
});

document.getElementById("btnSaveQuick").addEventListener("click", () => {
  const ds = document.getElementById("qDate").value;
  const key = getCycleKey(currentYear, currentMonth);
  if (!monthsCache[key].rows) monthsCache[key].rows = {};
  monthsCache[key].rows[ds] = {
    shift: "",
    inTime: document.getElementById("qInTime").value,
    outTime: document.getElementById("qOutTime").value,
    otHr: round2(parseFloat(document.getElementById("qOtHr").value) || 0),
    allow: round2(parseFloat(document.getElementById("qAllow").value) || 0)
  };
  scheduleMonthSave(key);
  document.getElementById("quickModal").classList.remove("open");
  renderAll();
  showToast(currentLang === "en" ? `Saved entry for ${ds}!` : `${ds} তারিখের এন্ট্রি সেভ হয়েছে!`, "success");
});

// ==================== ছুটি মডাল ====================
function openHolidaysModal() {
  renderHolidayModalList();
  if (typeof syncAllCustomDatePickers === "function") syncAllCustomDatePickers();
  document.getElementById("addHolName").value = "";
  document.getElementById("holidaysModal").classList.add("open");
}

function renderHolidayModalList() {
  const dates = generateCycleDates(currentYear, currentMonth);
  const list = document.getElementById("cycleHolidayList");
  list.innerHTML = "";
  let count = 0;
  const daysArr = getDays();

  dates.forEach(d => {
    const hol = getHolidayInfo(d);
    if (!hol) return;
    count++;
    const item = document.createElement("div");
    item.className = "holiday-item";
    item.innerHTML = `
      <div>
        <strong>${formatDateShort(d)} (${daysArr[d.getDay()]}${t("barSuffix")})</strong><br/>
        <span style="color:${hol.type === 'public' ? '#dc2626' : '#d97706'}; font-weight:600;">${hol.name}</span>
      </div>
      ${hol.type === "public" ? `<button type="button" class="soft-pill-btn red-text btn-rem-hol" data-iso="${hol.iso}">${t("delete")}</button>` : `<span style="font-size:0.75rem; color:var(--muted);">${t("weeklyLabel")}</span>`}
    `;
    list.appendChild(item);
  });

  if (count === 0) {
    list.innerHTML = `<p style="text-align:center; color:var(--muted); padding:10px;">${t("noHolInMonth")}</p>`;
  }
}

document.getElementById("btnOpenHolidays").addEventListener("click", openHolidaysModal);
document.getElementById("btnHomeHolidays").addEventListener("click", openHolidaysModal);
document.getElementById("btnCloseHolidays").addEventListener("click", () => {
  document.getElementById("holidaysModal").classList.remove("open");
});

document.getElementById("btnAddCustomHoliday").addEventListener("click", () => {
  const iso = document.getElementById("addHolDate").value;
  const name = document.getElementById("addHolName").value.trim();
  if (!iso || !name) return showToast(currentLang === "en" ? "Enter date & holiday name!" : "তারিখ ও ছুটির নাম লিখুন!", "error");
  delete removedHolidays[iso];
  customHolidays[iso] = name;
  saveLocalCache(new Date().toISOString());
  renderHolidayModalList();
  renderAll();
  document.getElementById("addHolName").value = "";
  showToast(currentLang === "en" ? "Custom holiday added!" : "নতুন ছুটি যোগ হয়েছে!", "success");
  saveProfileToCloud();
});

document.getElementById("cycleHolidayList").addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-rem-hol");
  if (!btn) return;
  const iso = btn.getAttribute("data-iso");
  if (customHolidays[iso]) delete customHolidays[iso];
  removedHolidays[iso] = true;
  saveLocalCache(new Date().toISOString());
  renderHolidayModalList();
  renderAll();
  showToast(currentLang === "en" ? "Holiday removed." : "ছুটি বাদ দেওয়া হয়েছে।");
  saveProfileToCloud();
});

// ==================== সেটিংস, ব্যাকআপ ও এক্সপোর্ট ====================
document.getElementById("btnOpenSettings").addEventListener("click", () => {
  const s = userSettings;
  document.getElementById("setCompany").value = s.company;
  document.getElementById("setAddress").value = s.address;
  document.getElementById("setName").value = s.name;
  document.getElementById("setDept").value = s.dept;
  document.getElementById("setId").value = s.empId;
  document.getElementById("setDesig").value = s.desig;
  document.getElementById("setCycleDay").value = getCycleStartDay();
  document.getElementById("setSalaryType").value = s.salaryType || "monthly";
  document.getElementById("setWeekend").value = s.weekendDays || "5";
  document.getElementById("setSalary").value = s.baseSalary;
  document.getElementById("setAttBonus").value = s.attBonus || 0;
  document.getElementById("setEid").value = s.eidBonus;
  document.getElementById("setOtRate").value = s.otRate;
  document.getElementById("setNightAllow").value = s.nightAllow;
  document.getElementById("setDutyHrs").value = s.shiftDutyHrs || s.genDutyHrs || 8;
  syncAllCustomSelects();
  document.getElementById("settingsModal").classList.add("open");
});

document.getElementById("btnCloseSettings").addEventListener("click", () => {
  document.getElementById("settingsModal").classList.remove("open");
});

document.getElementById("btnSaveSettings").addEventListener("click", () => {
  const oldBaseSal = Number(userSettings.baseSalary) || 0;
  userSettings = {
    ...userSettings,
    company: document.getElementById("setCompany").value.trim(),
    address: document.getElementById("setAddress").value.trim(),
    name: document.getElementById("setName").value.trim(),
    dept: document.getElementById("setDept").value.trim(),
    empId: document.getElementById("setId").value.trim(),
    desig: document.getElementById("setDesig").value.trim(),
    cycleStartDay: Math.min(31, Math.max(1, parseInt(document.getElementById("setCycleDay").value, 10) || 1)),
    salaryType: document.getElementById("setSalaryType").value || "monthly",
    weekendDays: document.getElementById("setWeekend").value,
    baseSalary: parseFloat(document.getElementById("setSalary").value) || 0,
    attBonus: parseFloat(document.getElementById("setAttBonus").value) || 0,
    eidBonus: parseFloat(document.getElementById("setEid").value) || 0,
    otRate: parseFloat(document.getElementById("setOtRate").value) || 0,
    nightAllow: parseFloat(document.getElementById("setNightAllow").value) || 0,
    genDutyHrs: parseFloat(document.getElementById("setDutyHrs").value) || 8,
    shiftDutyHrs: parseFloat(document.getElementById("setDutyHrs").value) || 8
  };
  syncToPhoneCalendarCycle();
  const curKey = getCycleKey(currentYear, currentMonth);
  if (monthsCache[curKey] && !monthsCache[curKey].salaryManual && (Number(monthsCache[curKey].salary) === 0 || Number(monthsCache[curKey].salary) === oldBaseSal)) {
    monthsCache[curKey].salary = userSettings.baseSalary;
    scheduleMonthSave(curKey);
  }
  saveLocalCache(new Date().toISOString());
  document.getElementById("settingsModal").classList.remove("open");
  initSelectors();
  renderAll();
  showToast(currentLang === "en" ? "Settings saved!" : "সেটিংস সেভ হয়েছে!", "success");
  saveProfileToCloud();
});

window.addEventListener("online", () => {
  if (currentUser) saveProfileToCloud();
});


// ==================== লোকাল প্রোফাইল ছবি আপলোড (Firebase-এ যাবে না) ====================
document.getElementById("btnPickPhoto").addEventListener("click", () => {
  document.getElementById("userPhotoInput").click();
});
document.getElementById("profAvatar").addEventListener("click", () => {
  document.getElementById("userPhotoInput").click();
});

document.getElementById("userPhotoInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

if (file.size > 2 * 1024 * 1024) {
    showToast(currentLang === "en" ? "Photo must be under 2MB!" : "ছবির সাইজ ২ এমবি-র কম হতে হবে!", "error");
    return;
  }

  const reader = new FileReader();
  reader.onload = (event) => {
    const base64Img = event.target.result;
    const key = `local_avatar_${currentUser ? currentUser.uid : 'guest'}`;
    try {
      localStorage.setItem(key, base64Img);
      document.getElementById("profAvatar").innerHTML = `<img src="${base64Img}" alt="Profile" />`;
      const topAv = document.getElementById("topMiniAvatar");
      if (topAv) topAv.innerHTML = `<img src="${base64Img}" alt="Profile" />`;
      showToast(currentLang === "en" ? "Profile photo updated!" : "প্রোফাইল ছবি সফলভাবে সেভ হয়েছে!", "success");
    } catch (err) {
      showToast(currentLang === "en" ? "Storage full, couldn't save photo." : "মেমোরিতে জায়গা কম থাকায় ছবি সেভ করা যায়নি।", "error");
    }
  };
  reader.readAsDataURL(file);
});
// ==================== কাস্টম প্রিমিয়াম সিলেক্ট পিকার ====================

function syncCustomSelectLabel(sel) {
  if (!sel || !sel._customBtn) return;
  const span = sel._customBtn.querySelector("span");
  const selectedOpt = sel.options[sel.selectedIndex];
  const text = selectedOpt ? selectedOpt.textContent : t("selectPlaceholder");
  span.textContent = text;
  sel._customBtn.classList.toggle("is-placeholder", !sel.value);
}

function syncAllCustomSelects() {
  document.querySelectorAll("select.native-hidden-select").forEach(syncCustomSelectLabel);
}

function openSelectPicker(sel) {
  const list = document.getElementById("selectPickerList");
  const titleEl = document.getElementById("selectPickerTitle");
  const group = sel.closest(".form-group");
  const lbl = group ? group.querySelector("label") : null;
  titleEl.textContent = lbl ? lbl.textContent : (sel.getAttribute("placeholder") || t("selectTitle"));

  list.innerHTML = "";
  Array.from(sel.options).forEach((opt) => {
    if (opt.hidden && opt.disabled && !opt.value) return;
    const btn = document.createElement("button");
    btn.type = "button";
    const isSel = String(opt.value) === String(sel.value);
    btn.className = `picker-option${isSel ? " selected" : ""}`;
    btn.innerHTML = `
      <span>${opt.textContent}</span>
      ${isSel ? '<svg class="picker-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : ""}
    `;
    btn.addEventListener("click", () => {
      sel.value = opt.value;
      syncCustomSelectLabel(sel);
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      document.getElementById("selectPickerModal").classList.remove("open");
    });
    list.appendChild(btn);
  });

  document.getElementById("selectPickerModal").classList.add("open");
}

function initCustomSelects() {
  document.querySelectorAll("select").forEach((sel) => {
    if (sel._customBtn) return;
    sel.classList.add("native-hidden-select");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "soft-select-btn";
    btn.innerHTML = `<span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;
    sel.insertAdjacentElement("afterend", btn);
    sel._customBtn = btn;
    btn.addEventListener("click", () => openSelectPicker(sel));
    syncCustomSelectLabel(sel);
  });
}

document.getElementById("btnClosePicker").addEventListener("click", () => {
  document.getElementById("selectPickerModal").classList.remove("open");
});

initCustomSelects();
// ==================== প্রিমিয়াম অ্যানালগ ঘড়ি টাইম পিকার ====================
let activeTimeInput = null;
let clkMode = "hour"; // "hour" অথবা "minute"
let clkHour12 = 8;
let clkMinute = 0;
let clkAmPm = "AM";

function formatTime12Label(hhmm) {
  if (!hhmm || !hhmm.includes(":")) return "-- : --";
  const [hStr, mStr] = hhmm.split(":");
  let h = parseInt(hStr, 10);
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${pad2(h)}:${mStr} ${ap}`;
}

function syncCustomTimeLabel(inp) {
  if (!inp || !inp._customTimeBtn) return;
  const span = inp._customTimeBtn.querySelector("span");
  const hasVal = Boolean(inp.value);
  span.textContent = hasVal ? formatTime12Label(inp.value) : "-- : --";
  inp._customTimeBtn.classList.toggle("is-placeholder", !hasVal);
}

function syncAllCustomTimePickers() {
  document.querySelectorAll('input[type="time"].native-hidden-time').forEach(syncCustomTimeLabel);
}

function renderClockUI() {
  document.getElementById("clkHourDisp").textContent = pad2(clkHour12);
  document.getElementById("clkMinDisp").textContent = pad2(clkMinute);
  document.getElementById("clkHourDisp").classList.toggle("active", clkMode === "hour");
  document.getElementById("clkMinDisp").classList.toggle("active", clkMode === "minute");

  document.getElementById("clkBtnAM").classList.toggle("active", clkAmPm === "AM");
  document.getElementById("clkBtnPM").classList.toggle("active", clkAmPm === "PM");

  const numbersBox = document.getElementById("clockNumbers");
  numbersBox.innerHTML = "";

  const radius = 88; // ডায়ালের ব্যাসার্ধ
  const centerX = 115;
  const centerY = 115;

  if (clkMode === "hour") {
    // ১ থেকে ১২ ঘণ্টা রেন্ডার
    for (let h = 1; h <= 12; h++) {
      const angle = (h * 30 - 90) * (Math.PI / 180);
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      const btn = document.createElement("div");
      btn.className = `clock-num-btn${h === clkHour12 ? " active" : ""}`;
      btn.style.left = `${x}px`;
      btn.style.top = `${y}px`;
      btn.textContent = h;

      btn.addEventListener("click", () => {
        clkHour12 = h;
        clkMode = "minute"; // ঘণ্টা সিলেক্ট হলেই অটোমেটিক মিনিটে যাবে
        renderClockUI();
      });
      numbersBox.appendChild(btn);
    }
    // কাটার কোণ
    const deg = (clkHour12 % 12) * 30;
    document.getElementById("clockHand").style.transform = `rotate(${deg}deg)`;
  } else {
    // ০ থেকে ৫৫ মিনিট রেন্ডার (৫ মিনিট পর পর)
    for (let m = 0; m < 60; m += 5) {
      const angle = (m * 6 - 90) * (Math.PI / 180);
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      const btn = document.createElement("div");
      const isSel = Math.round(clkMinute / 5) * 5 === m;
      btn.className = `clock-num-btn${isSel ? " active" : ""}`;
      btn.style.left = `${x}px`;
      btn.style.top = `${y}px`;
      btn.textContent = pad2(m);

      btn.addEventListener("click", () => {
        clkMinute = m;
        renderClockUI();
      });
      numbersBox.appendChild(btn);
    }
    // কাটার কোণ
    const deg = clkMinute * 6;
    document.getElementById("clockHand").style.transform = `rotate(${deg}deg)`;
  }
}

// ডায়ালে আঙুল দিয়ে টেনে কাটা ঘোরানোর সুবিধা (Touch/Drag)
function handleDialInteraction(e) {
  const dial = document.getElementById("clockDial");
  const rect = dial.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  let rad = Math.atan2(clientX - cx, cy - clientY);
  let deg = rad * (180 / Math.PI);
  if (deg < 0) deg += 360;

  if (clkMode === "hour") {
    let h = Math.round(deg / 30);
    clkHour12 = h === 0 ? 12 : h;
  } else {
    let m = Math.round(deg / 6);
    clkMinute = m === 60 ? 0 : m;
  }
  renderClockUI();
}

const dialEl = document.getElementById("clockDial");
if (dialEl) {
  dialEl.addEventListener("pointerdown", (e) => {
    handleDialInteraction(e);
    const onMove = (ev) => handleDialInteraction(ev);
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      if (clkMode === "hour") {
        clkMode = "minute";
        renderClockUI();
      }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  });
}

function openTimePicker(inp) {
  activeTimeInput = inp;
  const group = inp.closest(".form-group");
  const lbl = group ? group.querySelector("label") : null;
  document.getElementById("timePickerTitle").textContent = lbl ? lbl.textContent : t("pickTime");

  clkMode = "hour"; // সবসময় আগে ঘণ্টা দেখাবে
  if (inp.value && inp.value.includes(":")) {
    const [h, m] = inp.value.split(":").map(Number);
    clkAmPm = h >= 12 ? "PM" : "AM";
    clkHour12 = h % 12 || 12;
    clkMinute = m;
  } else {
    const d = new Date();
    const h = d.getHours();
    clkAmPm = h >= 12 ? "PM" : "AM";
    clkHour12 = h % 12 || 12;
    clkMinute = Math.floor(d.getMinutes() / 5) * 5;
  }

  renderClockUI();
  document.getElementById("timePickerModal").classList.add("open");
}

document.getElementById("clkHourDisp").addEventListener("click", () => { clkMode = "hour"; renderClockUI(); });
document.getElementById("clkMinDisp").addEventListener("click", () => { clkMode = "minute"; renderClockUI(); });
document.getElementById("clkBtnAM").addEventListener("click", () => { clkAmPm = "AM"; renderClockUI(); });
document.getElementById("clkBtnPM").addEventListener("click", () => { clkAmPm = "PM"; renderClockUI(); });

document.getElementById("clkBtnCancel").addEventListener("click", () => {
  document.getElementById("timePickerModal").classList.remove("open");
});

document.getElementById("clkBtnSet").addEventListener("click", () => {
  if (!activeTimeInput) return;
  let h24 = clkHour12 % 12;
  if (clkAmPm === "PM") h24 += 12;
  activeTimeInput.value = `${pad2(h24)}:${pad2(clkMinute)}`;
  syncCustomTimeLabel(activeTimeInput);
  activeTimeInput.dispatchEvent(new Event("change", { bubbles: true }));
  document.getElementById("timePickerModal").classList.remove("open");
});

function initCustomTimePickers() {
  document.querySelectorAll('input[type="time"]').forEach((inp) => {
    if (inp._customTimeBtn) return;
    inp.classList.add("native-hidden-time");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "soft-select-btn";
    btn.innerHTML = `<span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
    inp.insertAdjacentElement("afterend", btn);
    inp._customTimeBtn = btn;
    btn.addEventListener("click", () => openTimePicker(inp));
    syncCustomTimeLabel(inp);
  });
}

initCustomTimePickers();
// ==================== পপআপে × বাটন ও ফোনের ব্যাক বাটন সাপোর্ট ====================
let openModalStack = [];
let ignoreNextPopCount = 0;
let isClosingFromPop = false;

function initCenteredModalsUX() {
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    const title = backdrop.querySelector(".modal h2");
    if (title && !title.querySelector(".modal-close-x")) {
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "modal-close-x";
      closeBtn.setAttribute("aria-label", "বন্ধ করুন");
      closeBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
      closeBtn.addEventListener("click", () => {
        if (backdrop.dataset.locked !== "true") backdrop.classList.remove("open");
      });
      title.appendChild(closeBtn);
    }

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop && backdrop.dataset.locked !== "true") backdrop.classList.remove("open");
    });

    const obs = new MutationObserver(() => {
      const isOpen = backdrop.classList.contains("open");
      const idx = openModalStack.indexOf(backdrop);

      if (isOpen && idx === -1) {
        openModalStack.push(backdrop);
        try { history.pushState({ modalId: backdrop.id }, ""); } catch (e) {}
      } else if (!isOpen && idx !== -1) {
        openModalStack.splice(idx, 1);
        if (isClosingFromPop) {
          isClosingFromPop = false;
        } else {
          ignoreNextPopCount++;
          try { history.back(); } catch (e) { ignoreNextPopCount = Math.max(0, ignoreNextPopCount - 1); }
        }
      }
    });
    obs.observe(backdrop, { attributes: true, attributeFilter: ["class"] });
  });

  window.addEventListener("popstate", () => {
    if (ignoreNextPopCount > 0) {
      ignoreNextPopCount--;
      return;
    }
    if (openModalStack.length > 0) {
      const topModal = openModalStack[openModalStack.length - 1];
      if (topModal.dataset.locked === "true") {
        try { history.pushState({ modalId: topModal.id }, ""); } catch (e) {}
        return;
      }
      isClosingFromPop = true;
      topModal.classList.remove("open");
    }
  });
}
// ==================== কাস্টম সাদা ক্যালেন্ডার ডেট পিকার ====================
let activeDateInput = null;
let dpViewYear = new Date().getFullYear();
let dpViewMonth = new Date().getMonth();

function syncCustomDateLabel(inp) {
  if (!inp || !inp._customDateBtn) return;
  const span = inp._customDateBtn.querySelector("span");
  if (inp.value) {
    const [y, m, d] = inp.value.split("-");
    span.textContent = `${d}.${m}.${y.slice(-2)}`;
    inp._customDateBtn.classList.remove("is-placeholder");
  } else {
    span.textContent = t("pickDatePh");
    inp._customDateBtn.classList.add("is-placeholder");
  }
}

function syncAllCustomDatePickers() {
  document.querySelectorAll('input[type="date"].native-hidden-date').forEach(syncCustomDateLabel);
}

function renderDatePickerGrid() {
  document.getElementById("dpMonthLabel").textContent = `${getMonths()[dpViewMonth]} ${dpViewYear}`;
  const grid = document.getElementById("dpDaysGrid");
  grid.innerHTML = "";

  const firstDay = new Date(dpViewYear, dpViewMonth, 1).getDay();
  const totalDays = new Date(dpViewYear, dpViewMonth + 1, 0).getDate();
  const selectedVal = activeDateInput ? activeDateInput.value : "";

  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    empty.className = "dp-day-empty";
    grid.appendChild(empty);
  }

  for (let d = 1; d <= totalDays; d++) {
    const iso = `${dpViewYear}-${pad2(dpViewMonth + 1)}-${pad2(d)}`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `dp-day-btn${iso === selectedVal ? " active" : ""}`;
    btn.textContent = d;
    btn.addEventListener("click", () => {
      if (activeDateInput) {
        activeDateInput.value = iso;
        syncCustomDateLabel(activeDateInput);
        activeDateInput.dispatchEvent(new Event("change", { bubbles: true }));
      }
      document.getElementById("datePickerModal").classList.remove("open");
    });
    grid.appendChild(btn);
  }
}

function openDatePicker(inp) {
  activeDateInput = inp;
  if (inp.value) {
    const [y, m] = inp.value.split("-").map(Number);
    dpViewYear = y;
    dpViewMonth = m - 1;
  } else {
    const nowD = new Date();
    dpViewYear = nowD.getFullYear();
    dpViewMonth = nowD.getMonth();
  }
  renderDatePickerGrid();
  document.getElementById("datePickerModal").classList.add("open");
}

document.getElementById("dpPrevMonth").addEventListener("click", () => {
  dpViewMonth--;
  if (dpViewMonth < 0) { dpViewMonth = 11; dpViewYear--; }
  renderDatePickerGrid();
});
document.getElementById("dpNextMonth").addEventListener("click", () => {
  dpViewMonth++;
  if (dpViewMonth > 11) { dpViewMonth = 0; dpViewYear++; }
  renderDatePickerGrid();
});
document.getElementById("dpBtnCancel").addEventListener("click", () => {
  document.getElementById("datePickerModal").classList.remove("open");
});

function initCustomDatePickers() {
  document.querySelectorAll('input[type="date"]').forEach((inp) => {
    if (inp._customDateBtn) return;
    inp.classList.add("native-hidden-date");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "soft-select-btn";
    btn.innerHTML = `<span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;
    inp.insertAdjacentElement("afterend", btn);
    inp._customDateBtn = btn;
    btn.addEventListener("click", () => openDatePicker(inp));
    syncCustomDateLabel(inp);
  });
}

initCustomDatePickers();
initCenteredModalsUX();
// ==================== আজীবন কাজের হিস্ট্রি লজিক ====================
async function openLifetimeHistoryModal() {
  const modal = document.getElementById("historyModal");
  const listEl = document.getElementById("histMonthsList");
  listEl.innerHTML = `<div style="text-align:center; padding:20px; color:var(--muted); font-size:0.88rem;">${t("loadingCalc")}</div>`;
  modal.classList.add("open");

  if (cloudAvailable && currentUser) {
    try {
      const snap = await db.collection("users").doc(currentUser.uid).collection("months").get();
      snap.forEach(docSnap => {
        monthsCache[docSnap.id] = docSnap.data();
      });
      saveLocalCache();
    } catch (e) {
      console.warn("History fetch error:", e);
    }
  }

  const s = userSettings;
  const otRate = Number(s.otRate) || 0;
  const baseSal = Number(s.baseSalary) || 0;
  const isWorkOnly = s.salaryType === "daily" || s.salaryType === "work_monthly";
  const allKeys = Object.keys(monthsCache).sort().reverse();

let grandEarned = 0, totalDutyDays = 0, totalOtHours = 0, totalOtAmount = 0, totalAllowances = 0, activeMonths = 0;
  listEl.innerHTML = "";

  allKeys.forEach((key) => {
    const mData = monthsCache[key] || { rows: {} };
    const [yStr, mStr] = key.split("-");
    const y = parseInt(yStr, 10);
    const m = parseInt(mStr, 10);

    const dates = generateCycleDates(y, m);
    const totalDays = dates.length || 1;
    const monthSal = Number((!mData.salaryManual && Number(mData.salary) === 0) ? baseSal : (mData.salary ?? baseSal));
    const att = computeMonthlyAttBonus(mData, dates).effective;
    const fest = Number(mData.festBonus || 0);

    let mDuty = 0, mOtHr = 0, mAllow = 0, paidDays = 0;

    dates.forEach(d => {
      const ds = formatDateShort(d);
      const r = (mData.rows && mData.rows[ds]) || {};
      const hasWork = r.shift !== "Leave" && Boolean(r.inTime) && Boolean(r.outTime);

      if (["G", "A", "B", "C"].includes(r.shift) || hasWork) mDuty++;
      mOtHr += Number(r.otHr || 0);
      mAllow += Number(r.allow || 0);

      if (hasWork) paidDays++;
    });

    mOtHr = round2(mOtHr);
    const mOtAmt = round2(mOtHr * otRate);
    mAllow = round2(mAllow);

    // যেই মাসে কোনো ডিউটি, ওটি, ভাতা বা বোনাস নেই—তা হিস্ট্রিতে দেখাবে না
    const hasActivity = mDuty > 0 || mOtHr > 0 || mAllow > 0 || paidDays > 0 || att > 0 || fest > 0;
    if (!hasActivity) return;

    activeMonths++;
    let mEarned = 0;
    if (isWorkOnly) {
      const perDay = monthSal / totalDays;
      mEarned = round2(round2(perDay * paidDays) + mOtAmt + mAllow + att + fest);
    } else {
      mEarned = round2(monthSal + mOtAmt + mAllow + att + fest);
    }

    grandEarned += mEarned;
    totalDutyDays += mDuty;
    totalOtHours += mOtHr;
    totalOtAmount += mOtAmt;
    totalAllowances += mAllow;

    const item = document.createElement("div");
    item.className = "hist-month-card";
    item.innerHTML = `
      <div class="hist-month-info">
        <h5>${getCycleTitle(y, m)}</h5>
        <p>${t("filterDuty")}: ${mDuty} ${t("daysUnit")} • ${t("otWord")}: ${mOtHr.toFixed(2)} ${t("hrUnit")}</p>
      </div>
      <div class="hist-month-earned">
        <strong>${mEarned.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ৳</strong>
        <span>${mOtAmt > 0 ? `+ ${t("otWord")} ${mOtAmt.toFixed(0)}৳` : t("completed")}</span>
      </div>
    `;
    listEl.appendChild(item);
  });

  if (activeMonths === 0) {
    listEl.innerHTML = `<div style="text-align:center; padding:24px; color:var(--muted); font-size:0.88rem;">${t("noHistoryYet")}</div>`;
  }

  document.getElementById("histGrandEarned").textContent = grandEarned.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  document.getElementById("histTotalDuty").textContent = `${totalDutyDays} ${t("daysUnit")}`;
  document.getElementById("histTotalOt").textContent = `${totalOtHours.toFixed(2)} ${t("hrUnit")}`;
  document.getElementById("histTotalOtAmt").textContent = `${totalOtAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })} ৳`;
  document.getElementById("histTotalAllow").textContent = `${totalAllowances.toLocaleString(undefined, { maximumFractionDigits: 0 })} ৳`;

  const monthCount = activeMonths;
  if (monthCount >= 12) {
    const yrs = Math.floor(monthCount / 12);
    const remM = monthCount % 12;
    document.getElementById("histTenureBadge").textContent = remM > 0 ? `${yrs} ${t("yrUnit")} ${remM} ${t("moUnit")}` : `${yrs} ${t("yrUnit")}`;
  } else {
    document.getElementById("histTenureBadge").textContent = `${monthCount} ${t("moUnit")}`;
  }
}

document.getElementById("btnOpenHistory").addEventListener("click", openLifetimeHistoryModal);
document.getElementById("btnCloseHistory").addEventListener("click", () => {
  document.getElementById("historyModal").classList.remove("open");
});

document.getElementById("topMiniAvatar").addEventListener("click", () => switchTab("Profile"));

// ==================== ভাষা পরিবর্তনের ইঞ্জিন (Bangla / English) ====================
function setTextSafe(el, text) {
  if (!el) return;
  const textNode = Array.from(el.childNodes).find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0);
  if (textNode) textNode.textContent = text;
  else el.prepend(document.createTextNode(text));
}

function setFieldLabel(inputId, text) {
  const inp = document.getElementById(inputId);
  const lbl = inp && inp.closest(".form-group") ? inp.closest(".form-group").querySelector("label") : null;
  if (lbl) lbl.textContent = text;
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");

  document.querySelectorAll(".lang-switch .lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
  });
  const topLangBtn = document.getElementById("btnTopLang");
  if (topLangBtn) topLangBtn.textContent = currentLang === "bn" ? "EN" : "বাং";

  // Auth Screen
  const authH1 = document.querySelector(".auth-card h1");
  if (authH1) authH1.textContent = t("appName");
  const authSub = document.querySelector(".auth-card p.sub");
  if (authSub) authSub.textContent = t("authSub");
  document.getElementById("welcomeTodayPill").textContent = `${t("todayPrefix")}: ${getTodayText()}`;
  document.getElementById("tabLogin").textContent = t("loginTab");
  document.getElementById("tabRegister").textContent = t("registerTab");
  document.getElementById("authSubmitBtn").textContent = authMode === "login" ? t("loginBtn") : t("registerBtn");
  document.getElementById("btnForgot").textContent = t("forgotBtn");

  const phMap = {
    regName: "phName", regPhone: "phPhone", authEmail: "phEmail", authPassword: "phPass",
    regCompany: "phCompany", regId: "phId", regDept: "phDept", regDesig: "phDesig",
    regCycleDay: "phCycleDay", regSalary: "phSalary", regEid: "phEid",
    regOtRate: "phOtRate", regNightAllow: "phNightAllow", regAttBonus: "phAttBonus", regDutyHrs: "phDutyHrs"
  };
  Object.keys(phMap).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.placeholder = t(phMap[id]);
  });

  const updateWeekendSel = (id, withPh) => {
    const sel = document.getElementById(id);
    if (!sel) return;
    Array.from(sel.options).forEach(o => {
      if (o.value === "" && withPh) o.textContent = t("optWeekendPh");
      else if (o.value === "5") o.textContent = t("optFri");
      else if (o.value === "6") o.textContent = t("optSat");
      else if (o.value === "5,6") o.textContent = t("optFriSat");
    });
  };
  updateWeekendSel("regWeekend", true);
  updateWeekendSel("setWeekend", false);

  const updateSalTypeSel = (id, withPh) => {
    const sel = document.getElementById(id);
    if (!sel) return;
    Array.from(sel.options).forEach(o => {
      if (o.value === "" && withPh) o.textContent = t("optSalTypePh");
      else if (o.value === "monthly") o.textContent = t("optMonthly");
      else if (o.value === "daily") o.textContent = t("optDaily");
    });
  };
  updateSalTypeSel("regSalaryType", true);
  updateSalTypeSel("setSalaryType", false);

  // Home Tab
  const heroH2 = document.querySelector(".hero-card-top h2");
  if (heroH2) heroH2.textContent = t("monthlyIncome");
  const bannerH3 = document.querySelector("#btnBannerQuickEntry h3");
  if (bannerH3) bannerH3.textContent = t("dutyEntry");
  const dutyH4 = document.querySelector("#btnJumpSheet h4");
  if (dutyH4) dutyH4.textContent = t("workDuty");
  const otSubEl = document.getElementById("homeOtSub");
  if (otSubEl && otSubEl.previousElementSibling) otSubEl.previousElementSibling.textContent = t("otCalc");
  const allowSubEl = document.getElementById("homeAllowSub");
  if (allowSubEl) {
    if (allowSubEl.previousElementSibling) allowSubEl.previousElementSibling.textContent = t("nightAllow");
    allowSubEl.textContent = t("extraAllow");
  }
  const holH4 = document.querySelector("#btnHomeHolidays h4");
  if (holH4) holH4.textContent = t("monthHolidays");

  // Sheet Filters
  const fMap = { all: "filterAll", duty: "filterDuty", ot: "filterOt", holiday: "filterHol" };
  document.querySelectorAll("#sheetFilterPills .filter-pill").forEach(p => {
    const k = p.getAttribute("data-filter");
    if (fMap[k]) p.textContent = t(fMap[k]);
  });

  // Salary Tab
  const payH3 = document.querySelector("#tabSalary .payslip-head h3");
  if (payH3) payH3.textContent = t("payslipTitle");
  const salOtHrEl = document.getElementById("salOtHr");
  if (salOtHrEl && salOtHrEl.parentElement) {
    const hrV = salOtHrEl.textContent;
    const rtV = document.getElementById("salOtRate")?.textContent || "0";
    salOtHrEl.parentElement.innerHTML = `${t("otLabel")} (<span id="salOtHr">${hrV}</span> ${t("hrShort")} × <span id="salOtRate">${rtV}</span> ৳)`;
  }
  const salAllowEl = document.getElementById("salAllow");
  if (salAllowEl && salAllowEl.previousElementSibling) salAllowEl.previousElementSibling.textContent = t("nightAndAllow");
  const attInp = document.getElementById("inpAttBonus");
  if (attInp && attInp.previousElementSibling) attInp.previousElementSibling.textContent = t("attBonus");
  const festInp = document.getElementById("inpFestBonus");
  if (festInp && festInp.closest(".pay-row")) {
    const sp = festInp.closest(".pay-row").querySelector("span");
    if (sp) sp.textContent = t("eidBonus");
  }
  document.getElementById("btnApplyEid").textContent = t("applyEidBtn");
  const grandEl = document.getElementById("salGrandTotal");
  if (grandEl && grandEl.previousElementSibling) grandEl.previousElementSibling.textContent = t("totalPayable");
  const clrH4 = document.querySelector("#btnClearMonth h4");
  const clrP = document.querySelector("#btnClearMonth p");
  if (clrH4) clrH4.textContent = t("clearMonth");
  if (clrP) clrP.textContent = t("clearMonthSub");

  // Profile Tab
  const holListH4 = document.querySelector("#btnOpenHolidays h4");
  if (holListH4) holListH4.textContent = t("holidayList");
  const holCnt = document.getElementById("badgeHolidayCount")?.textContent || "0";
  const holSubP = document.querySelector("#btnOpenHolidays p");
  if (holSubP) holSubP.innerHTML = `${t("totalHolidays")}: <span id="badgeHolidayCount">${holCnt}</span> ${t("daysUnit")}`;
  const setH4 = document.querySelector("#btnOpenSettings h4");
  if (setH4) setH4.textContent = t("profileSettings");
  const histH4 = document.querySelector("#btnOpenHistory h4");
  if (histH4) histH4.textContent = t("workHistory");
  document.getElementById("profHistorySub").textContent = t("workHistorySub");
  document.getElementById("lblLangTitle").textContent = t("langTitle");
  document.getElementById("lblLangSub").textContent = t("langSub");
  setTextSafe(document.getElementById("btnLogout"), " " + t("logout"));

  // Bottom Nav
  const navMap = { Home: "navHome", Sheet: "navSheet", Salary: "navSalary", Profile: "navProfile" };
  document.querySelectorAll(".nav-btn").forEach(b => {
    const lbl = b.querySelector(".nav-lbl");
    const k = navMap[b.getAttribute("data-tab")];
    if (lbl && k) lbl.textContent = t(k);
  });

  // Modals
  setTextSafe(document.querySelector("#quickModal h2"), t("dutyEntry"));
  setFieldLabel("qDate", t("date"));
  setFieldLabel("qInTime", t("inTime"));
  setFieldLabel("qOutTime", t("outTime"));
  setFieldLabel("qOtHr", t("otHours"));
  setFieldLabel("qAllow", t("nightAllowInput"));
  document.getElementById("btnDeleteQuick").textContent = t("delete");
  document.getElementById("btnCloseQuick").textContent = t("cancel");
  document.getElementById("btnSaveQuick").textContent = t("save");

  setTextSafe(document.querySelector("#holidaysModal h2"), t("monthHolidays"));
  const addHolStrong = document.querySelector("#holidaysModal .add-hol-box strong");
  if (addHolStrong) addHolStrong.textContent = t("addCustomHol");
  setFieldLabel("addHolDate", t("date"));
  setFieldLabel("addHolName", t("holName"));
  document.getElementById("addHolName").placeholder = t("holPlaceholder");
  document.getElementById("btnAddCustomHoliday").textContent = t("addHolBtn");
  document.getElementById("btnCloseHolidays").textContent = t("close");

  setTextSafe(document.querySelector("#settingsModal h2"), t("settingsTitle"));
  setFieldLabel("setCompany", t("lblCompany"));
  setFieldLabel("setAddress", t("lblAddress"));
  setFieldLabel("setName", t("lblName"));
  setFieldLabel("setId", t("lblId"));
  setFieldLabel("setDept", t("lblDept"));
  setFieldLabel("setDesig", t("lblDesig"));
  setFieldLabel("setCycleDay", t("lblCycleDay"));
  setFieldLabel("setWeekend", t("lblWeekend"));
  setFieldLabel("setSalaryType", t("lblSalaryType"));
  setFieldLabel("setSalary", t("lblSalary"));
  setFieldLabel("setEid", t("lblEid"));
  setFieldLabel("setOtRate", t("lblOtRate"));
  setFieldLabel("setNightAllow", t("lblNightAllow"));
  setFieldLabel("setAttBonus", t("lblAttBonus"));
  setFieldLabel("setDutyHrs", t("lblDutyHrs"));
  document.getElementById("btnCloseSettings").textContent = t("cancel");
  document.getElementById("btnSaveSettings").textContent = t("save");

  setTextSafe(document.querySelector("#selectPickerModal h2"), t("selectTitle"));
  document.getElementById("btnClosePicker").textContent = t("cancel");
  setTextSafe(document.querySelector("#timePickerModal h2"), t("pickTime"));
  document.getElementById("clkBtnCancel").textContent = t("cancel");
  document.getElementById("clkBtnSet").textContent = t("setBtn");
  setTextSafe(document.querySelector("#confirmModal h2"), t("confirmTitle"));
  document.getElementById("btnConfirmNo").textContent = t("cancel");
  document.getElementById("btnConfirmYes").textContent = t("confirmDeleteBtn");
  setTextSafe(document.querySelector("#datePickerModal h2"), t("pickDate"));
  document.getElementById("dpBtnCancel").textContent = t("cancel");
  const dpDays = getDays();
  document.querySelectorAll("#datePickerModal .dp-weekdays span").forEach((sp, i) => {
    if (dpDays[i]) sp.textContent = dpDays[i];
  });

  const histTitleSpan = document.querySelector("#historyModal h2 > span:first-child");
  if (histTitleSpan) histTitleSpan.textContent = t("lifetimeHistoryTitle");
  const histSmall = document.querySelector("#historyModal .hist-grand-total small");
  if (histSmall) histSmall.textContent = t("totalIncome");
  const statSpans = document.querySelectorAll("#historyModal .hist-stat-box span");
  const statKeys = ["totalDuty", "totalOt", "otIncome", "totalAllow"];
  statSpans.forEach((sp, idx) => { if (statKeys[idx]) sp.textContent = t(statKeys[idx]); });
  const histRecLbl = document.querySelector("#historyModal .tp-sec-lbl");
  if (histRecLbl) histRecLbl.textContent = t("monthlyRecord");
  document.getElementById("btnCloseHistory").textContent = t("close");
  document.getElementById("updTitle").textContent = t("updTitle");
  document.getElementById("btnUpdateLater").textContent = t("updLater");
  document.getElementById("btnUpdateNow").textContent = t("updNow");

  syncAllCustomSelects();
  syncAllCustomDatePickers();
}

function setLanguage(lang) {
  currentLang = lang === "en" ? "en" : "bn";
  localStorage.setItem("beton_app_lang", currentLang);
  applyLanguage();
  initSelectors();
  if (currentUser) renderAll();
  if (document.getElementById("holidaysModal").classList.contains("open")) renderHolidayModalList();
  if (document.getElementById("historyModal").classList.contains("open")) openLifetimeHistoryModal();
}

document.querySelectorAll(".lang-switch").forEach(sw => {
  sw.addEventListener("click", (e) => {
    const btn = e.target.closest(".lang-btn");
    if (!btn) return;
    setLanguage(btn.getAttribute("data-lang"));
  });
});

document.getElementById("btnTopLang").addEventListener("click", () => {
  setLanguage(currentLang === "bn" ? "en" : "bn");
});

applyLanguage();
// ==================== অ্যাপ আপডেট চেকার (অনলাইন + অফলাইন লক) ====================
const UPDATE_LOCK_KEY = "beton_pending_update";
let latestUpdateUrl = "";
let updateCheckedOnce = false;

function showUpdateModalFromData(data) {
  const modal = document.getElementById("updateModal");
  const latestVer = Number(data.latestVersion) || 0;

  if (latestVer <= APP_VERSION) {
    modal.dataset.locked = "false";
    modal.classList.remove("open");
    return false;
  }

  const isForced = Boolean(data.forceUpdate);
  latestUpdateUrl = (data.updateUrl || "").trim();
  const customMsg = (currentLang === "en" ? data.messageEn : data.messageBn) || data.message || t("updDefaultMsg");

  modal.dataset.locked = isForced ? "true" : "false";
  const closeX = modal.querySelector(".modal-close-x");
  if (closeX) closeX.style.display = isForced ? "none" : "inline-flex";
  document.getElementById("btnUpdateLater").style.display = isForced ? "none" : "inline-flex";
  document.getElementById("updTitle").textContent = t("updTitle");
  document.getElementById("updVersionBadge").textContent = `v${APP_VERSION} → v${latestVer}`;
  document.getElementById("updMessage").textContent = customMsg;
  modal.classList.add("open");
  return true;
}

async function checkAppUpdate() {
  // ১. আগে অফলাইন লক চেক করা (নেট বন্ধ থাকলেও পপআপ আটকে রাখবে)
  try {
    const rawLock = localStorage.getItem(UPDATE_LOCK_KEY);
    if (rawLock) {
      const cached = JSON.parse(rawLock);
      if (Number(cached.latestVersion) > APP_VERSION && Boolean(cached.forceUpdate)) {
        showUpdateModalFromData(cached);
      } else {
        localStorage.removeItem(UPDATE_LOCK_KEY);
      }
    }
  } catch (e) {}

  // ২. অনলাইনে Firebase থেকে সর্বশেষ তথ্য আনা
  try {
    const docRef = db.collection("appConfig").doc("version");
    const snap = await withTimeout(
      navigator.onLine ? docRef.get({ source: "server" }).catch(() => docRef.get()) : docRef.get(),
      8000
    );
    updateCheckedOnce = true;

    if (!snap.exists) {
      localStorage.removeItem(UPDATE_LOCK_KEY);
      return;
    }

    const data = snap.data() || {};
    const latestVer = Number(data.latestVersion) || 0;
    const isForced = Boolean(data.forceUpdate);

    if (latestVer > APP_VERSION && isForced) {
      localStorage.setItem(UPDATE_LOCK_KEY, JSON.stringify({
        latestVersion: latestVer,
        forceUpdate: true,
        updateUrl: data.updateUrl || "",
        message: data.message || "",
        messageBn: data.messageBn || "",
        messageEn: data.messageEn || ""
      }));
    } else {
      localStorage.removeItem(UPDATE_LOCK_KEY);
    }

    showUpdateModalFromData(data);
  } catch (e) {}
}

document.getElementById("btnUpdateLater").addEventListener("click", () => {
  document.getElementById("updateModal").classList.remove("open");
});

document.getElementById("btnUpdateNow").addEventListener("click", () => {
  if (!navigator.onLine) {
    showToast(currentLang === "en" ? "Turn on internet to download the update." : "আপডেট ডাউনলোড করতে ইন্টারনেট চালু করুন।", "error");
    return;
  }
  if (!latestUpdateUrl) {
    showToast(currentLang === "en" ? "Update link not set yet." : "আপডেট লিংক দেওয়া হয়নি।", "info");
    return;
  }
  const win = window.open(latestUpdateUrl, "_blank");
  if (!win) window.location.href = latestUpdateUrl;
});

checkAppUpdate();