function daysUntil(isoDateString) {
  if (!isoDateString) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(isoDateString);
  target.setHours(0, 0, 0, 0);
  const diffMs = target.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

// Returns a small object describing the visual urgency treatment for a deadline.
function urgencyInfo(isoDateString) {
  const days = daysUntil(isoDateString);
  if (days === null) {
    return { days: null, tier: "none", label: "No deadline listed" };
  }
  if (days < 0) {
    return { days, tier: "closed", label: "Closed" };
  }
  if (days <= 7) {
    return { days, tier: "critical", label: days === 0 ? "Closes today" : `${days}d left` };
  }
  if (days <= 14) {
    return { days, tier: "soon", label: `${days}d left` };
  }
  if (days <= 30) {
    return { days, tier: "upcoming", label: `${days}d left` };
  }
  return { days, tier: "relaxed", label: `${days}d left` };
}

function formatHumanDate(isoDateString) {
  if (!isoDateString) return "";
  const d = new Date(isoDateString);
  return d.toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" });
}

module.exports = { daysUntil, urgencyInfo, formatHumanDate };
