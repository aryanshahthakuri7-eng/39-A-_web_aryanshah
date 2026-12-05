/**
 * Rule-based 4-point gift recommendation engine (matching GiftGenie logic).
 * Checks: Recipient (1), Occasion (1), Budget (1), Interest (1).
 */
export function evaluateGiftMatch(gift, prefs = {}) {
  let score = 0;
  const matches = {
    recipient: false,
    occasion: false,
    budget: false,
    interest: false,
  };

  if (
    prefs.recipient &&
    gift.recipient &&
    gift.recipient.toLowerCase() === String(prefs.recipient).trim().toLowerCase()
  ) {
    score++;
    matches.recipient = true;
  }

  if (prefs.occasion) {
    const targetOcc = String(prefs.occasion).trim().toLowerCase();
    const giftOccId = String(gift.occasion_id ?? "");
    const giftOccName = (gift.occasion_name ?? "").toLowerCase();
    if (targetOcc === giftOccId || targetOcc === giftOccName) {
      score++;
      matches.occasion = true;
    }
  }

  if (prefs.budget) {
    const price = Number(gift.price);
    const b = String(prefs.budget).trim().toLowerCase();
    let budgetMatch = false;

    if (b === "under_1000" || b === "under rs. 1,000") {
      budgetMatch = price < 1000;
    } else if (b === "1000_3000" || b === "rs. 1,000–3,000" || b === "rs. 1,000-3,000") {
      budgetMatch = price >= 1000 && price <= 3000;
    } else if (b === "3000_5000" || b === "rs. 3,000–5,000" || b === "rs. 3,000-5,000") {
      budgetMatch = price > 3000 && price <= 5000;
    } else if (b === "above_5000" || b === "rs. 5,000+") {
      budgetMatch = price > 5000;
    }

    if (budgetMatch) {
      score++;
      matches.budget = true;
    }
  }

  if (prefs.interest) {
    const targetInt = String(prefs.interest).trim().toLowerCase();
    if (
      targetInt === (gift.interest ?? "").toLowerCase() ||
      targetInt === (gift.category_name ?? "").toLowerCase()
    ) {
      score++;
      matches.interest = true;
    }
  }

  let level = "Low Match";
  if (score === 4) level = "Highly Recommended";
  else if (score === 3) level = "Recommended";
  else if (score === 2) level = "Alternative";

  const matchedTerms = [];
  if (matches.recipient) matchedTerms.push("recipient");
  if (matches.occasion) matchedTerms.push("occasion");
  if (matches.budget) matchedTerms.push("budget");
  if (matches.interest) {
    matchedTerms.push(`${String(prefs.interest).trim().toLowerCase()} interest`);
  }

  let reason = "Popular alternative choice.";
  if (matchedTerms.length === 1) {
    reason = `Matches your ${matchedTerms[0]}.`;
  } else if (matchedTerms.length > 1) {
    const last = matchedTerms.pop();
    reason = `Matches your ${matchedTerms.join(", ")} and ${last}.`;
  }

  return {
    score,
    maxScore: 4,
    level,
    reason,
    matches,
  };
}

export function formatNepalesePrice(price) {
  return `Rs. ${Number(price).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}
