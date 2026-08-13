const db = require("./index");

// Helper: ISO date N days from now (can be negative for "just closed", but we avoid that)
function daysFromNow(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

const opportunities = [
  // ---- Nigerian Federal Scholarships ----
  {
    title: "Federal Government Scholarship Board (FGSB) Undergraduate Award",
    type: "scholarship",
    description:
      "Annual federal scholarship for Nigerian undergraduates in accredited tertiary institutions, covering tuition support and a yearly stipend. Applications open through the FGSB portal each session.",
    provider_name: "Federal Government Scholarship Board",
    country_scope: "Nigeria",
    field_of_study: "Any",
    education_level: "Undergraduate",
    funding_amount: "₦200,000/year stipend",
    is_fully_funded: 0,
    application_deadline: daysFromNow(9),
    application_url: "https://scholarship.fmes.gov.ng",
    source_type: "institution_submitted",
    verification_status: "verified",
  },
  {
    title: "PTDF Overseas Scholarship Scheme (OSS)",
    type: "scholarship",
    description:
      "Fully funded MSc and PhD scholarships in oil, gas and energy-related fields at partner universities in the UK, France, Malaysia and Russia, sponsored by the Petroleum Technology Development Fund.",
    provider_name: "Petroleum Technology Development Fund",
    country_scope: "International",
    field_of_study: "Engineering,Sciences",
    education_level: "Postgraduate",
    funding_amount: "Fully funded (tuition, flights, upkeep)",
    is_fully_funded: 1,
    application_deadline: daysFromNow(46),
    application_url: "https://ptdf.gov.ng/oss",
    source_type: "partner_feed",
    verification_status: "verified",
  },
  {
    title: "NLNG/NNPC Foundation National Merit Scholarship",
    type: "scholarship",
    description:
      "Merit-based undergraduate scholarship for Nigerian students in science, engineering and technology disciplines, awarded through a competitive national essay and screening exercise.",
    provider_name: "NNPC/NLNG Foundation",
    country_scope: "Nigeria",
    field_of_study: "Engineering,Sciences",
    education_level: "Undergraduate",
    funding_amount: "₦150,000/year",
    is_fully_funded: 0,
    application_deadline: daysFromNow(120),
    application_url: "https://nnpcgroup.com/scholarship",
    source_type: "partner_feed",
    verification_status: "unverified",
  },

  // ---- Nigerian State Scholarship Boards ----
  {
    title: "Lagos State Scholarship Board Bursary Award",
    type: "scholarship",
    description:
      "Annual bursary for indigenes of Lagos State enrolled in accredited Nigerian universities, polytechnics and colleges of education, disbursed per session.",
    provider_name: "Lagos State Scholarship Board",
    country_scope: "Nigeria",
    field_of_study: "Any",
    education_level: "Undergraduate",
    funding_amount: "₦50,000/session",
    is_fully_funded: 0,
    application_deadline: daysFromNow(20),
    application_url: "https://scholarship.lagosstate.gov.ng",
    source_type: "institution_submitted",
    verification_status: "verified",
  },
  {
    title: "Rivers State Sustainable Development Scholarship",
    type: "scholarship",
    description:
      "Scholarship scheme for indigenes of Rivers State pursuing degrees in medicine, engineering and the sciences, in Nigerian and select foreign institutions.",
    provider_name: "Rivers State Scholarship Board",
    country_scope: "Nigeria",
    field_of_study: "Sciences,Medicine,Engineering",
    education_level: "Undergraduate,Postgraduate",
    funding_amount: "Up to ₦300,000/year",
    is_fully_funded: 0,
    application_deadline: daysFromNow(7),
    application_url: "https://riversstate.gov.ng/scholarship",
    source_type: "institution_submitted",
    verification_status: "unverified",
  },
  {
    title: "Kano State Scholarship & Endowment Fund Award",
    type: "scholarship",
    description:
      "Financial support for Kano State indigenes in tertiary institutions, prioritising education, health sciences and agriculture-related courses.",
    provider_name: "Kano State Scholarship Board",
    country_scope: "Nigeria",
    field_of_study: "Education,Health Sciences,Agriculture",
    education_level: "Undergraduate",
    funding_amount: "₦40,000/session",
    is_fully_funded: 0,
    application_deadline: daysFromNow(65),
    application_url: "https://kanostate.gov.ng/scholarship",
    source_type: "ai_discovered",
    verification_status: "unverified",
  },
  {
    title: "Delta State Bursary Scheme",
    type: "scholarship",
    description:
      "Bursary award for Delta State students in Nigerian tertiary institutions, applied for through local government area education offices.",
    provider_name: "Delta State Scholarship Board",
    country_scope: "Nigeria",
    field_of_study: "Any",
    education_level: "Undergraduate",
    funding_amount: "₦30,000/session",
    is_fully_funded: 0,
    application_deadline: daysFromNow(200),
    application_url: "https://deltastate.gov.ng/bursary",
    source_type: "ai_discovered",
    verification_status: "unverified",
  },

  // ---- Nigerian Private / Corporate Scholarships ----
  {
    title: "MTN Foundation Science & Technology Scholarship",
    type: "scholarship",
    description:
      "Scholarship for undergraduates in science, engineering and technology at Nigerian federal universities, with an emphasis on female STEM students.",
    provider_name: "MTN Foundation",
    country_scope: "Nigeria",
    field_of_study: "Engineering,Sciences,Technology",
    education_level: "Undergraduate",
    funding_amount: "₦250,000/year",
    is_fully_funded: 0,
    application_deadline: daysFromNow(13),
    application_url: "https://mtnonline.com/foundation/scholarship",
    source_type: "partner_feed",
    verification_status: "verified",
  },
  {
    title: "Access Bank W Power Scholarship",
    type: "scholarship",
    description:
      "Scholarship and mentorship programme for female undergraduates studying business, finance or STEM courses at Nigerian universities.",
    provider_name: "Access Bank Plc",
    country_scope: "Nigeria",
    field_of_study: "Business,Finance,Sciences",
    education_level: "Undergraduate",
    funding_amount: "₦200,000/year + mentorship",
    is_fully_funded: 0,
    application_deadline: daysFromNow(34),
    application_url: "https://accessbankplc.com/wpower",
    source_type: "institution_submitted",
    verification_status: "verified",
  },
  {
    title: "Dangote Foundation National Scholarship for Girls",
    type: "scholarship",
    description:
      "Scholarship supporting the education of girls from underserved communities across Nigeria at secondary and early undergraduate levels.",
    provider_name: "Dangote Foundation",
    country_scope: "Nigeria",
    field_of_study: "Any",
    education_level: "Secondary school,Undergraduate",
    funding_amount: "Full tuition + stipend",
    is_fully_funded: 1,
    application_deadline: daysFromNow(88),
    application_url: "https://dangote.com/foundation/education",
    source_type: "partner_feed",
    verification_status: "verified",
  },

  // ---- International Scholarships ----
  {
    title: "Chevening Scholarship (UK)",
    type: "scholarship",
    description:
      "UK government's global scholarship programme funding one-year master's degrees for future leaders, including a strong annual cohort of Nigerian scholars.",
    provider_name: "UK Foreign, Commonwealth & Development Office",
    country_scope: "International",
    field_of_study: "Any",
    education_level: "Postgraduate",
    funding_amount: "Fully funded",
    is_fully_funded: 1,
    application_deadline: daysFromNow(150),
    application_url: "https://chevening.org/nigeria",
    source_type: "partner_feed",
    verification_status: "verified",
  },
  {
    title: "Mastercard Foundation Scholars Program",
    type: "scholarship",
    description:
      "Fully funded undergraduate and graduate scholarships for academically talented young Africans facing financial barriers, hosted at partner universities across Africa and internationally.",
    provider_name: "Mastercard Foundation",
    country_scope: "International",
    field_of_study: "Any",
    education_level: "Undergraduate,Postgraduate",
    funding_amount: "Fully funded (tuition, living, travel)",
    is_fully_funded: 1,
    application_deadline: daysFromNow(11),
    application_url: "https://mastercardfdn.org/scholars",
    source_type: "partner_feed",
    verification_status: "verified",
  },
  {
    title: "DAAD Scholarships for Development-Related Postgraduate Courses",
    type: "scholarship",
    description:
      "German Academic Exchange Service scholarship for Nigerian graduates to pursue master's programmes in Germany relevant to sustainable development.",
    provider_name: "DAAD (Germany)",
    country_scope: "International",
    field_of_study: "Engineering,Sciences,Development Studies",
    education_level: "Postgraduate",
    funding_amount: "Fully funded",
    is_fully_funded: 1,
    application_deadline: daysFromNow(75),
    application_url: "https://daad.de/en/nigeria",
    source_type: "partner_feed",
    verification_status: "verified",
  },
  {
    title: "Fulbright Foreign Student Program",
    type: "scholarship",
    description:
      "US government-funded scholarship for Nigerian graduate students to pursue master's or PhD study at American universities across all fields.",
    provider_name: "US Department of State",
    country_scope: "International",
    field_of_study: "Any",
    education_level: "Postgraduate",
    funding_amount: "Fully funded",
    is_fully_funded: 1,
    application_deadline: daysFromNow(260),
    application_url: "https://foreign.fulbrightonline.org",
    source_type: "partner_feed",
    verification_status: "verified",
  },
  {
    title: "Commonwealth Shared Scholarships",
    type: "scholarship",
    description:
      "UK-funded master's scholarships for students from developing Commonwealth countries, including Nigeria, in subjects linked to development.",
    provider_name: "Commonwealth Scholarship Commission",
    country_scope: "International",
    field_of_study: "Development Studies,Sciences,Business",
    education_level: "Postgraduate",
    funding_amount: "Fully funded",
    is_fully_funded: 1,
    application_deadline: daysFromNow(5),
    application_url: "https://cscuk.fcdo.gov.uk",
    source_type: "partner_feed",
    verification_status: "unverified",
  },

  // ---- Internships ----
  {
    title: "GTCO (Guaranty Trust) Graduate Internship Programme",
    type: "internship",
    description:
      "Six-month structured internship for recent graduates across banking operations, technology and customer experience at GTCO offices in Nigeria.",
    provider_name: "Guaranty Trust Holding Company",
    country_scope: "Nigeria",
    field_of_study: "Business,Finance,Technology",
    education_level: "Recent graduate",
    funding_amount: "₦120,000/month stipend",
    is_fully_funded: 0,
    application_deadline: daysFromNow(18),
    application_url: "https://gtcoplc.com/careers/internship",
    source_type: "institution_submitted",
    verification_status: "verified",
  },
  {
    title: "Flutterwave Product & Engineering Internship",
    type: "internship",
    description:
      "Paid internship for undergraduates and recent graduates to work alongside product and engineering teams building payment infrastructure for Africa.",
    provider_name: "Flutterwave",
    country_scope: "Nigeria",
    field_of_study: "Technology,Engineering",
    education_level: "Undergraduate,Recent graduate",
    funding_amount: "₦150,000/month stipend",
    is_fully_funded: 0,
    application_deadline: daysFromNow(29),
    application_url: "https://flutterwave.com/careers",
    source_type: "ai_discovered",
    verification_status: "unverified",
  },
  {
    title: "Google STEP Internship Program",
    type: "internship",
    description:
      "Remote-friendly internship for first- and second-year undergraduate students in computer science and related fields, with technical mentorship from Google engineers.",
    provider_name: "Google",
    country_scope: "International",
    field_of_study: "Technology,Engineering",
    education_level: "Undergraduate",
    funding_amount: "Paid + housing stipend where applicable",
    is_fully_funded: 0,
    application_deadline: daysFromNow(97),
    application_url: "https://buildyourfuture.withgoogle.com/programs/step",
    source_type: "partner_feed",
    verification_status: "verified",
  },
  {
    title: "United Nations Online Volunteering & Internship",
    type: "internship",
    description:
      "Remote internship opportunities supporting UN agency projects on development, health and policy, open to students and recent graduates worldwide.",
    provider_name: "United Nations",
    country_scope: "International",
    field_of_study: "Development Studies,Any",
    education_level: "Undergraduate,Postgraduate,Recent graduate",
    funding_amount: "Unpaid (remote, flexible)",
    is_fully_funded: 0,
    application_deadline: daysFromNow(41),
    application_url: "https://unv.org/opportunities",
    source_type: "ai_discovered",
    verification_status: "unverified",
  },
  {
    title: "Dangote Group Graduate Internship Scheme",
    type: "internship",
    description:
      "Rotational internship exposing recent graduates to operations, engineering and supply chain functions within the Dangote Group.",
    provider_name: "Dangote Group",
    country_scope: "Nigeria",
    field_of_study: "Engineering,Business,Sciences",
    education_level: "Recent graduate",
    funding_amount: "₦100,000/month stipend",
    is_fully_funded: 0,
    application_deadline: daysFromNow(160),
    application_url: "https://dangote.com/careers",
    source_type: "institution_submitted",
    verification_status: "unverified",
  },

  // ---- Fellowships ----
  {
    title: "Tony Elumelu Foundation Entrepreneurship Programme",
    type: "fellowship",
    description:
      "Africa's largest entrepreneurship programme, offering seed capital, mentorship and training to young African entrepreneurs, including a large Nigerian cohort each year.",
    provider_name: "Tony Elumelu Foundation",
    country_scope: "International",
    field_of_study: "Business,Any",
    education_level: "Undergraduate,Postgraduate,Recent graduate,Working professional",
    funding_amount: "$5,000 seed funding",
    is_fully_funded: 1,
    application_deadline: daysFromNow(24),
    application_url: "https://tefconnect.com",
    source_type: "partner_feed",
    verification_status: "verified",
  },
  {
    title: "Mandela Washington Fellowship (YALI)",
    type: "fellowship",
    description:
      "US government-funded leadership fellowship for young African leaders, including a six-week academic and leadership institute at a US university.",
    provider_name: "US Department of State / YALI",
    country_scope: "International",
    field_of_study: "Any",
    education_level: "Working professional,Recent graduate",
    funding_amount: "Fully funded",
    is_fully_funded: 1,
    application_deadline: daysFromNow(190),
    application_url: "https://yali.state.gov/mwf",
    source_type: "partner_feed",
    verification_status: "verified",
  },
  {
    title: "MEST Africa Entrepreneur-in-Training Fellowship",
    type: "fellowship",
    description:
      "One-year, fully funded fellowship in Accra and Lagos training aspiring tech entrepreneurs in software development, business and communications.",
    provider_name: "MEST Africa",
    country_scope: "International",
    field_of_study: "Technology,Business",
    education_level: "Undergraduate,Recent graduate",
    funding_amount: "Fully funded + monthly stipend",
    is_fully_funded: 1,
    application_deadline: daysFromNow(58),
    application_url: "https://meltwater.org/mest",
    source_type: "ai_discovered",
    verification_status: "unverified",
  },
  {
    title: "Aspen New Voices Fellowship",
    type: "fellowship",
    description:
      "Media fellowship training grassroots experts, including several Nigerian development practitioners, to become confident public voices and op-ed writers.",
    provider_name: "Aspen Institute",
    country_scope: "International",
    field_of_study: "Any",
    education_level: "Working professional",
    funding_amount: "Fully funded",
    is_fully_funded: 1,
    application_deadline: daysFromNow(4),
    application_url: "https://aspeninstitute.org/newvoices",
    source_type: "ai_discovered",
    verification_status: "unverified",
  },

  // ---- Conferences / Seminars / Webinars ----
  {
    title: "Lagos Startup Week",
    type: "conference",
    description:
      "Annual gathering of founders, investors and policymakers across Lagos, featuring panels, pitch competitions and networking sessions for the Nigerian tech ecosystem.",
    provider_name: "Lagos Startup Week",
    country_scope: "Nigeria",
    field_of_study: "Business,Technology",
    education_level: "Any",
    funding_amount: "Free (in-person, Lagos)",
    is_fully_funded: 0,
    application_deadline: daysFromNow(16),
    application_url: "https://lagosstartupweek.com",
    source_type: "institution_submitted",
    verification_status: "verified",
  },
  {
    title: "Abuja International Trade Fair Youth Business Seminar",
    type: "seminar",
    description:
      "Business skills seminar for young entrepreneurs held alongside the Abuja International Trade Fair, covering export readiness and access to finance.",
    provider_name: "Abuja Chamber of Commerce",
    country_scope: "Nigeria",
    field_of_study: "Business",
    education_level: "Any",
    funding_amount: "Free (in-person, Abuja)",
    is_fully_funded: 0,
    application_deadline: daysFromNow(38),
    application_url: "https://abujachamber.org/trade-fair",
    source_type: "ai_discovered",
    verification_status: "unverified",
  },
  {
    title: "DevFest Nigeria",
    type: "conference",
    description:
      "Google Developer Groups' flagship community conference in Nigeria for software developers, with tracks on AI, mobile, cloud and web development.",
    provider_name: "Google Developer Groups Nigeria",
    country_scope: "Nigeria",
    field_of_study: "Technology,Engineering",
    education_level: "Any",
    funding_amount: "Free (in-person, Lagos)",
    is_fully_funded: 0,
    application_deadline: daysFromNow(72),
    application_url: "https://devfest.gdgnigeria.org",
    source_type: "institution_submitted",
    verification_status: "verified",
  },
  {
    title: "How to Win International Scholarships — Live Webinar",
    type: "webinar",
    description:
      "Free virtual masterclass walking Nigerian students through building a competitive scholarship application, with a live Q&A from past Chevening and Mastercard scholars.",
    provider_name: "Naija Opportunities Community",
    country_scope: "International",
    field_of_study: "Any",
    education_level: "Any",
    funding_amount: "Free (virtual)",
    is_fully_funded: 0,
    application_deadline: daysFromNow(3),
    application_url: "https://zoom.us/webinar/scholarship-masterclass",
    source_type: "user_submitted",
    verification_status: "unverified",
  },
  {
    title: "AI in African Healthcare — Virtual Seminar Series",
    type: "webinar",
    description:
      "Three-part virtual seminar series exploring applications of artificial intelligence in African healthcare systems, featuring researchers from Nigerian teaching hospitals.",
    provider_name: "African Health AI Network",
    country_scope: "International",
    field_of_study: "Health Sciences,Technology",
    education_level: "Postgraduate,Working professional",
    funding_amount: "Free (virtual)",
    is_fully_funded: 0,
    application_deadline: daysFromNow(21),
    application_url: "https://africahealthai.org/webinar",
    source_type: "ai_discovered",
    verification_status: "unverified",
  },
  {
    title: "Nigerian Economic Summit (NES)",
    type: "conference",
    description:
      "High-profile annual summit convening government, private sector and academia to discuss Nigeria's economic policy direction, with dedicated youth and student sessions.",
    provider_name: "Nigerian Economic Summit Group",
    country_scope: "Nigeria",
    field_of_study: "Business,Development Studies",
    education_level: "Any",
    funding_amount: "Free (in-person, Abuja)",
    is_fully_funded: 0,
    application_deadline: daysFromNow(105),
    application_url: "https://nesgroup.org/summit",
    source_type: "institution_submitted",
    verification_status: "verified",
  },
  {
    title: "Data Science Nigeria Bootcamp Webinar Series",
    type: "webinar",
    description:
      "Weekly virtual training series introducing machine learning and data science fundamentals to Nigerian students, leading into a hands-on bootcamp application.",
    provider_name: "Data Science Nigeria",
    country_scope: "Nigeria",
    field_of_study: "Technology,Sciences",
    education_level: "Undergraduate,Postgraduate,Recent graduate",
    funding_amount: "Free (virtual)",
    is_fully_funded: 0,
    application_deadline: daysFromNow(12),
    application_url: "https://datasciencenigeria.org/bootcamp",
    source_type: "partner_feed",
    verification_status: "verified",
  },
];

function run() {
  const insert = db.prepare(`
    INSERT INTO opportunities
      (title, type, description, provider_name, country_scope, field_of_study, education_level,
       funding_amount, is_fully_funded, application_deadline, application_url, source_type, verification_status)
    VALUES
      (@title, @type, @description, @provider_name, @country_scope, @field_of_study, @education_level,
       @funding_amount, @is_fully_funded, @application_deadline, @application_url, @source_type, @verification_status)
  `);

  const clear = db.transaction(() => {
    db.prepare("DELETE FROM saved_opportunities").run();
    db.prepare("DELETE FROM opportunities").run();
  });

  const insertAll = db.transaction((rows) => {
    for (const row of rows) insert.run(row);
  });

  clear();
  insertAll(opportunities);

  console.log(`Seeded ${opportunities.length} opportunities into data.db`);
}

run();
