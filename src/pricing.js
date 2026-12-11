import { getIssue, getModel, getPart, getVisit } from "./data.js";

export const COMMISSION = 0.1;

const round50 = (n) => Math.round(n / 50) * 50;

// Technician quote for one issue, before booking fee
export function quoteFor(tech, issueId, modelId = null, partId = "compatible") {
  const issue = getIssue(issueId);
  if (!issue) return 0;
  const tier = modelId ? getModel(modelId)?.tier ?? 1 : 1;
  const part = getPart(partId)?.mult ?? 1;
  const partEffect = issueId === "software" ? 1 : part; // software jobs have no parts
  return round50(issue.base * tech.priceMult * tier * partEffect);
}

// Full breakdown shown on the price slip
export function breakdown(quote, visitId) {
  const fee = getVisit(visitId)?.fee ?? 0;
  const commission = Math.round(quote * COMMISSION);
  return {
    quote,
    fee,
    total: quote + fee,
    technicianGets: quote - commission,
    commission,
    platformEarns: fee + commission,
  };
}

export const rs = (n) => "Rs " + Math.round(n).toLocaleString("en-PK");
