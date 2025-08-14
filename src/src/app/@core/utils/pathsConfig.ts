export const AUTHS = "Auth";

const ROOTS_AUTH = "/Auth";
const ROOTS_AGENT = "/Agent";
const ROOTS_DASHBOARD = `${ROOTS_AGENT}/Dashboard`;
// const ROOTS_ADMIN = `/Admin`;
const ROOTS_MANDATAIRE = `/Mandataire`;
const ROOTS_AGENT_SALES = "/AgentSales";
const ROOTS_AGENT_CORNER = "AgentCorner";
const ROOTS_CLAIMS = "Claims";
// const ROOTS_CUSTOMER = "CustomerZone";
const ROOTS_QUOTES = `${ROOTS_MANDATAIRE}/Quotes`;
const ROOTS_POLICIES = `${ROOTS_MANDATAIRE}/Policies`;

export function dynamicPath(root = "Dashboard") {
  const lang = localStorage.getItem("lang") || "fr";
  const currentRoot = lang.toString() === "fr" ? "Tableau-de-bord" : root;
  return currentRoot;
}

export function path(root: string, resLint: string) {
  return `${root}${resLint}`;
}

export const PATH_AUTH = {
  root: ROOTS_AUTH,
  login: path(ROOTS_AUTH, "/Login"),
  activateAccount: path(ROOTS_AUTH, "/ActivateAccount"),
};

export const PATH_ANGENT_MODUELES = {
  dashboard: ROOTS_DASHBOARD,
  admin: ROOTS_MANDATAIRE,
};

export const PATH_LEAD = {
  root: path(ROOTS_MANDATAIRE, "/Leads"),
  list: path(ROOTS_MANDATAIRE, "/Leads/List"),
  addLead: path(ROOTS_MANDATAIRE, "/Leads/AddLead"),
  editLead: (leadId: string) =>
    path(ROOTS_MANDATAIRE, `/Leads/EditLead/${leadId}`),
};

export const PATH_PRODUCT = {
  root: path(ROOTS_MANDATAIRE, "/Products"),
  brochureware: path(ROOTS_MANDATAIRE, "/Products/Brochureware"),
  productBenefits: path(ROOTS_MANDATAIRE, "/Products/product-benefits"),
  productBenefitsAzetudes: path(
    ROOTS_MANDATAIRE,
    "/Products/product-benefits-azetudes",
  ),
  productBrochureViewAzetudes: path(
    ROOTS_MANDATAIRE,
    "/Products/Brochureware/product-brochure-view-azetudes",
  ),
  productBrochureViewAzSolidas: path(
    ROOTS_MANDATAIRE,
    "/Products/Brochureware/product-brochure-view-azsolidas",
  ),
  productBrochureViewAzRetraite: path(
    ROOTS_MANDATAIRE,
    "/Products/Brochureware/product-brochure-view-azretraite",
  ),
  productBrochureViewAzApa: path(
    ROOTS_MANDATAIRE,
    "/Products/Brochureware/product-brochure-view-azapa",
  ),
  productBrochureViewAzProtecta: path(
    ROOTS_MANDATAIRE,
    "/Products/Brochureware/product-brochure-view-azprotecta",
  ),
  productBrochureViewAzAuto: path(
    ROOTS_MANDATAIRE,
    "/Products/Brochureware/product-brochure-view-azauto",
  ),

  productBrochureViewVoyage: path(
    ROOTS_MANDATAIRE,
    "/Products/Brochureware/product-brochure-view-voyage",
  ),
};

export const PATH_QUOTES = {
  root: ROOTS_QUOTES,
  getQuote: path(ROOTS_QUOTES, "/GetQuote"),
  manageQuotes: path(ROOTS_QUOTES, "/ManageQuotes"),
  quoteGetquoteApa: path(ROOTS_QUOTES, "/GetQuote/quote-getquote-apa"),
  quoteGetquoteAuto: path(ROOTS_QUOTES, "/GetQuote/quote-getquote-auto"),
  quoteGetquoteEtudes: path(ROOTS_QUOTES, "/GetQuote/quote-getquote-etudes"),
  quoteGetquoteProtecta: path(
    ROOTS_QUOTES,
    "/GetQuote/quote-getquote-protecta",
  ),
  quoteGetquoteRetraite: path(
    ROOTS_QUOTES,
    "/GetQuote/quote-getquote-retraite",
  ),
  quoteGetquoteSolidas: path(ROOTS_QUOTES, "/GetQuote/quote-getquote-solidas"),
  quoteGetQuoteVoyage: path(ROOTS_QUOTES, "/GetQuote/quote-getquote-voyage"),
  quoteGetQuoteMrh: path(ROOTS_QUOTES, "/GetQuote/quote-getquote-mrh"),
  quoteGetQuoteMoloMolo: path(
    ROOTS_QUOTES,
    "/GetQuote/quote-getquote-molo-molo",
  ),
  quoteGetQuotePackObseque: path(
    ROOTS_QUOTES,
    "/GetQuote/quote-getquote-pack-obseque",
  ),

  buyQuotesEtudes: (quoteId: string) =>
    path(ROOTS_QUOTES, `/ManageQuotes/BuyQuotesEtudes/${quoteId}`),
  buyQuoteApa: (quoteId: string) =>
    path(ROOTS_QUOTES, `/ManageQuotes/BuyQuoteApa/${quoteId}`),
  buyQuotesothrs: path(ROOTS_QUOTES, "/ManageQuotes/BuyQuotesothrs"),
  buyQuotesRetraite: (quoteId: string) =>
    path(ROOTS_QUOTES, `/ManageQuotes/BuyQuotesRetraite/${quoteId}`),
  buyQuoteAuto: (quoteId: string) =>
    path(ROOTS_QUOTES, `/ManageQuotes/BuyQuoteAuto/${quoteId}`),
  buyQuotesSolidas: (quoteId: string) =>
    path(ROOTS_QUOTES, `/ManageQuotes/BuyQuotesSolidas/${quoteId}`),
  buyQuoteProtecta: (quoteId: string) =>
    path(ROOTS_QUOTES, `/ManageQuotes/BuyQuoteProtecta/${quoteId}`),
  manageQuotesViewEtudes: path(ROOTS_QUOTES, "/ManageQuotes/ViewEtudes"),
  manageQuotesViewSolidas: path(ROOTS_QUOTES, "/ManageQuotes/ViewSolidas"),
  manageQuotesViewRetraite: path(ROOTS_QUOTES, "/ManageQuotes/ViewRetraite"),
  manageQuotesViewProtecta: path(ROOTS_QUOTES, "/ManageQuotes/ViewProtecta"),
  manageQuotesViewApa: path(ROOTS_QUOTES, "/ManageQuotes/ViewApa"),
  manageQuotesViewAuto: (quoteId: string) =>
    path(ROOTS_QUOTES, `/ManageQuotes/ViewAuto/${quoteId}`),
  manageQuotesViewMotor: (quoteId: string) =>
    path(ROOTS_QUOTES, `/ManageQuotes/ViewMotor/${quoteId}`),
  manageQuotesViewVoyage: (quoteId: string) =>
    path(ROOTS_QUOTES, `/ManageQuotes/ViewQuoteVoyage/${quoteId}`),
  manageQuotesSubscriptionAzvayage: (quoteId: string) =>
    path(ROOTS_QUOTES, `/ManageQuotes/subscriptionAzVayage/${quoteId}`),
};

export const PATH_CUSTOMER_ZONE = {
  root: path(ROOTS_MANDATAIRE, "/CustomerZone"),
  list: path(ROOTS_MANDATAIRE, "/CustomerZone/Customer"),
  add: path(ROOTS_MANDATAIRE, "/CustomerZone/EditCustomer"),
  edit: (customerId: string) =>
    path(ROOTS_MANDATAIRE, `/CustomerZone/EditCustomer/${customerId}`),
  queries: path(ROOTS_MANDATAIRE, "/CustomerZone/Queries"),
  changeRequests: path(ROOTS_MANDATAIRE, "/CustomerZone/ChangeRequests"),
  editQuery: path(ROOTS_MANDATAIRE, "/CustomerZone/EditQuery"),
};

export const PATH_PLOLICIES = {
  root: ROOTS_POLICIES,
  managePolicyInitiateClaimLife: path(
    ROOTS_POLICIES,
    "/ManagePolicyInitiateClaimLife",
  ),
  managePolicies: path(ROOTS_POLICIES, "/ManagePolicies"),
  managePolicyInitiateClaimApa: path(
    ROOTS_POLICIES,
    "/ManagePolicyInitiateClaimApa",
  ),
  managePolicyInitiateClaimAuto: path(
    ROOTS_POLICIES,
    "/ManagePolicyInitiateClaimAuto",
  ),
  generateDocuments: path(ROOTS_POLICIES, "/GenerateDocuments"),
  managePolicyViewLife: (contratNumber: string) =>
    path(ROOTS_POLICIES, `/ManagePolicyViewLife/${contratNumber}`),
  managePolicyViewAPA: (contratNumber: string) =>
    path(ROOTS_POLICIES, `/ManagePolicyViewAPA/${contratNumber}`),
  managePolicyViewAuto: (contratNumber: string) =>
    path(ROOTS_POLICIES, `/ManagePolicyViewAuto/${contratNumber}`),
  managePolicyViewMoto: (contratNumber: string) =>
    path(ROOTS_POLICIES, `/ManagePolicyViewMoto/${contratNumber}`),
};

export const PATH_FAQ = {
  root: `${ROOTS_MANDATAIRE}/FAQ`,
  FAQDetails: `${ROOTS_MANDATAIRE}/FAQDetails`,
};

export const PATH_ANGENT_CORNER = {
  connectionRequest: path(ROOTS_AGENT_CORNER, "/ConnectionRequest"),
  paymentCollection: path(ROOTS_AGENT_CORNER, "/PaymentCollection"),
  manageNotifications: path(ROOTS_AGENT_CORNER, "/ManageNotifications"),
  customerMeetings: path(ROOTS_AGENT_CORNER, "/CustomerMeetings"),
};

export const PATH_CLAIMS = {
  root: ROOTS_CLAIMS,
  manageClaimsView: path(ROOTS_CLAIMS, "/ManageClaimsView"),
  manageClaimsViewModify: path(ROOTS_CLAIMS, "/ManageClaimsViewModify"),
  manageClaims: path(ROOTS_CLAIMS, "/ManageClaims"),
};

export const PATH_CHAP_CHAP = {
  root: ROOTS_AGENT_SALES,
  motorcycle: path(ROOTS_AGENT_SALES, "/ChapChapMoto"),
  auto: path(ROOTS_AGENT_SALES, "/ChapChapAuto"),
  contracts: path(ROOTS_AGENT_SALES, "/ChapChapContracts"),
};
