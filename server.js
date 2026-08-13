require("dotenv").config();
const express = require("express");
const session = require("express-session");
const path = require("path");
const db = require("./db");
const { urgencyInfo, formatHumanDate } = require("./utils/deadline");
const {
  NIGERIAN_STATES,
  FIELDS_OF_STUDY,
  EDUCATION_LEVELS,
  OPPORTUNITY_TYPES,
  PROVIDER_TYPES,
} = require("./utils/constants");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "naija-opportunities-dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 * 30 }, // 30 days
  })
);

// Make small helpers + constants available in every view without repeating requires
app.use((req, res, next) => {
  res.locals.urgencyInfo = urgencyInfo;
  res.locals.formatHumanDate = formatHumanDate;
  res.locals.currentPath = req.path;
  next();
});

function getCurrentProfile(req) {
  if (!req.session.studentId) return null;
  return db
    .prepare("SELECT * FROM student_profiles WHERE id = ?")
    .get(req.session.studentId);
}

// ---------- Landing page ----------
app.get("/", (req, res) => {
  res.render("index", { page: "home", subscribed: req.query.subscribed === "1" });
});

app.post("/subscribe", (req, res) => {
  const { email, whatsapp_number } = req.body;
  if (email || whatsapp_number) {
    db.prepare(
      "INSERT INTO subscribers (email, whatsapp_number) VALUES (?, ?)"
    ).run(email || null, whatsapp_number || null);
  }
  res.redirect("/?subscribed=1");
});

// ---------- Quiz ----------
app.get("/quiz", (req, res) => {
  res.render("quiz", {
    page: "quiz",
    states: NIGERIAN_STATES,
    fields: FIELDS_OF_STUDY,
    levels: EDUCATION_LEVELS,
    types: OPPORTUNITY_TYPES,
    errors: null,
    old: {},
  });
});

app.post("/quiz", (req, res) => {
  const {
    education_level,
    field_of_study,
    field_of_study_other,
    state,
    interested_types,
    scope,
    contact_method,
    email,
    whatsapp_number,
  } = req.body;

  const errors = [];
  if (!education_level) errors.push("Please tell us your current status.");
  if (!field_of_study) errors.push("Please select a field of study.");
  if (!state) errors.push("Please select your state of residence.");
  if (!interested_types) errors.push("Please pick at least one opportunity type.");
  if (contact_method === "whatsapp" && !whatsapp_number) {
    errors.push("Please add a WhatsApp number so we can reach you.");
  }
  if (contact_method === "email" && !email) {
    errors.push("Please add an email address so we can reach you.");
  }

  if (errors.length) {
    return res.render("quiz", {
      page: "quiz",
      states: NIGERIAN_STATES,
      fields: FIELDS_OF_STUDY,
      levels: EDUCATION_LEVELS,
      types: OPPORTUNITY_TYPES,
      errors,
      old: req.body,
    });
  }

  const resolvedField =
    field_of_study === "Other" && field_of_study_other
      ? field_of_study_other.trim()
      : field_of_study;

  const typesList = Array.isArray(interested_types)
    ? interested_types
    : [interested_types];
  const interestedTypesStr = typesList.includes("All")
    ? "All"
    : typesList.join(",");

  const wantsInternational = scope === "international" || scope === "both" ? 1 : 0;
  const wantsLocal = scope === "local" || scope === "both" ? 1 : 0;

  const result = db
    .prepare(
      `INSERT INTO student_profiles
        (email, whatsapp_number, education_level, field_of_study, state, interested_types, wants_international, wants_local)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      email || null,
      whatsapp_number || null,
      education_level,
      resolvedField,
      state,
      interestedTypesStr,
      wantsInternational,
      wantsLocal
    );

  req.session.studentId = result.lastInsertRowid;
  res.redirect("/matches");
});

// ---------- Matches ----------
app.get("/matches", (req, res) => {
  const profile = getCurrentProfile(req);
  if (!profile) {
    return res.redirect("/quiz");
  }

  let query = `SELECT * FROM opportunities WHERE is_active = 1`;
  const params = [];

  // Country scope
  const scopeClauses = [];
  if (profile.wants_local) scopeClauses.push("country_scope = 'Nigeria'");
  if (profile.wants_international) scopeClauses.push("country_scope = 'International'");
  if (scopeClauses.length) {
    query += ` AND (${scopeClauses.join(" OR ")})`;
  }

  // Field of study — match profile field, "Any", or fall back to showing everything
  // if the student's free-text field doesn't exist in our seed taxonomy.
  query += ` AND (field_of_study LIKE ? OR field_of_study LIKE '%Any%')`;
  params.push(`%${profile.field_of_study}%`);

  // Education level
  query += ` AND (education_level LIKE ? OR education_level LIKE '%Any%')`;
  params.push(`%${profile.education_level}%`);

  // Opportunity types
  if (profile.interested_types && profile.interested_types !== "All") {
    const types = profile.interested_types.split(",");
    query += ` AND type IN (${types.map(() => "?").join(",")})`;
    params.push(...types);
  }

  query += ` ORDER BY application_deadline ASC`;

  let matches = db.prepare(query).all(...params);

  // Fallback: if the strict filter is too strict (common for free-text "Other" fields),
  // relax the field-of-study constraint so the student still sees something relevant.
  let relaxed = false;
  if (matches.length === 0) {
    let fallbackQuery = `SELECT * FROM opportunities WHERE is_active = 1`;
    const fallbackParams = [];
    if (scopeClauses.length) fallbackQuery += ` AND (${scopeClauses.join(" OR ")})`;
    fallbackQuery += ` AND (education_level LIKE ? OR education_level LIKE '%Any%')`;
    fallbackParams.push(`%${profile.education_level}%`);
    if (profile.interested_types && profile.interested_types !== "All") {
      const types = profile.interested_types.split(",");
      fallbackQuery += ` AND type IN (${types.map(() => "?").join(",")})`;
      fallbackParams.push(...types);
    }
    fallbackQuery += ` ORDER BY application_deadline ASC`;
    matches = db.prepare(fallbackQuery).all(...fallbackParams);
    relaxed = matches.length > 0;
  }

  const savedIds = new Set(
    db
      .prepare("SELECT opportunity_id FROM saved_opportunities WHERE student_id = ?")
      .all(profile.id)
      .map((r) => r.opportunity_id)
  );

  res.render("matches", {
    page: "matches",
    profile,
    matches,
    savedIds,
    relaxed,
  });
});

app.post("/save/:opportunityId", (req, res) => {
  const profile = getCurrentProfile(req);
  if (!profile) return res.redirect("/quiz");

  const opportunityId = Number(req.params.opportunityId);
  db.prepare(
    `INSERT OR IGNORE INTO saved_opportunities (student_id, opportunity_id) VALUES (?, ?)`
  ).run(profile.id, opportunityId);

  res.redirect(req.get("referer") || "/matches");
});

app.post("/unsave/:opportunityId", (req, res) => {
  const profile = getCurrentProfile(req);
  if (!profile) return res.redirect("/quiz");

  const opportunityId = Number(req.params.opportunityId);
  db.prepare(
    `DELETE FROM saved_opportunities WHERE student_id = ? AND opportunity_id = ?`
  ).run(profile.id, opportunityId);

  res.redirect(req.get("referer") || "/matches");
});

app.get("/saved", (req, res) => {
  const profile = getCurrentProfile(req);
  if (!profile) return res.redirect("/quiz");

  const saved = db
    .prepare(
      `SELECT o.* FROM opportunities o
       INNER JOIN saved_opportunities s ON s.opportunity_id = o.id
       WHERE s.student_id = ?
       ORDER BY o.application_deadline ASC`
    )
    .all(profile.id);

  const savedIds = new Set(saved.map((o) => o.id));

  res.render("saved", { page: "saved", profile, saved, savedIds });
});

// ---------- Institutions / providers ----------
app.get("/for-institutions", (req, res) => {
  res.render("for-institutions", {
    page: "institutions",
    providerTypes: PROVIDER_TYPES,
    errors: null,
    old: {},
    submitted: false,
  });
});

app.post("/for-institutions", (req, res) => {
  const { org_name, org_type, contact_email, contact_phone, wants_to_list, message } = req.body;

  const errors = [];
  if (!org_name) errors.push("Please tell us your organisation's name.");
  if (!org_type) errors.push("Please select an organisation type.");
  if (!contact_email && !contact_phone) errors.push("Please leave an email or phone number.");

  if (errors.length) {
    return res.render("for-institutions", {
      page: "institutions",
      providerTypes: PROVIDER_TYPES,
      errors,
      old: req.body,
      submitted: false,
    });
  }

  db.prepare(
    `INSERT INTO provider_leads (org_name, org_type, contact_email, contact_phone, wants_to_list, message)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(org_name, org_type, contact_email || null, contact_phone || null, wants_to_list || null, message || null);

  res.render("for-institutions", {
    page: "institutions",
    providerTypes: PROVIDER_TYPES,
    errors: null,
    old: {},
    submitted: true,
  });
});

// ---------- Admin (no auth — internal test views) ----------
app.get("/admin/opportunities", (req, res) => {
  const opportunities = db
    .prepare("SELECT * FROM opportunities ORDER BY application_deadline ASC")
    .all();
  res.render("admin/opportunities", { page: "admin", opportunities });
});

app.get("/admin/leads", (req, res) => {
  const providerLeads = db
    .prepare("SELECT * FROM provider_leads ORDER BY created_at DESC")
    .all();
  const studentProfiles = db
    .prepare("SELECT * FROM student_profiles ORDER BY created_at DESC")
    .all();
  const subscribers = db
    .prepare("SELECT * FROM subscribers ORDER BY created_at DESC")
    .all();
  res.render("admin/leads", { page: "admin", providerLeads, studentProfiles, subscribers });
});

// ---------- 404 ----------
app.use((req, res) => {
  res.status(404).render("404", { page: "404" });
});

app.listen(PORT, () => {
  console.log(`Naija Opportunities running at http://localhost:${PORT}`);
});
