const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue",
  "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu",
  "FCT (Abuja)", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina",
  "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo",
  "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

const FIELDS_OF_STUDY = [
  "Engineering", "Sciences", "Technology", "Business", "Finance",
  "Health Sciences", "Medicine", "Education", "Development Studies",
  "Agriculture", "Law", "Arts & Humanities", "Social Sciences", "Other",
];

const EDUCATION_LEVELS = [
  { value: "Secondary school", label: "Secondary school leaver" },
  { value: "Undergraduate", label: "Undergraduate" },
  { value: "Postgraduate", label: "Postgraduate" },
  { value: "Recent graduate", label: "Recent graduate" },
  { value: "Working professional", label: "Working professional" },
];

const OPPORTUNITY_TYPES = [
  { value: "scholarship", label: "Scholarships" },
  { value: "internship", label: "Internships" },
  { value: "fellowship", label: "Fellowships" },
  { value: "conference", label: "Conferences & Seminars" },
  { value: "seminar", label: "Conferences & Seminars" },
  { value: "webinar", label: "Webinars" },
];

const PROVIDER_TYPES = [
  "School",
  "Government agency or parastatal",
  "NGO",
  "Company",
  "Individual",
];

module.exports = {
  NIGERIAN_STATES,
  FIELDS_OF_STUDY,
  EDUCATION_LEVELS,
  OPPORTUNITY_TYPES,
  PROVIDER_TYPES,
};
