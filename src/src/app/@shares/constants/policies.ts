import { PolicyStatusEnum } from "&app/agent-modules/models";

export const CARDS_DATA = [
  {
    label: "act_pol",
    value: 0,
    type: PolicyStatusEnum.ACTIF,
  },
  { label: "near_renew", value: 0, type: PolicyStatusEnum.RENEWALS },
  { label: "mature_pol", value: 0, type: PolicyStatusEnum.UNDERWRITTEN },
];

export const COLUNMS = [
  { field: "contractNumber", header: "pol_no", columnFilter: true },
  { field: "firstname", header: "cust_name", columnFilter: true },
  { field: "birthdate", header: "d_o_b", columnFilter: false },
  { field: "phone", header: "ph_no", columnFilter: true },
  { field: "productModel", header: "products_list", columnFilter: false },
  { field: "dateOfEffect", header: "pol_init", columnFilter: true },
  { field: "Consult_policy", header: "view_pol", columnFilter: false },
  { field: "sharee", header: "sharee", columnFilter: false },
  { field: "status", header: "status", columnFilter: false },
];
export const FILTER_FIELDS = ["firstname", "lastname", "phone", "productModel"];
export const CLICKABLE_FIELDS = ["Consult_policy", "sharee", "status"];
export const SORT_FIELD = "id";

export const CUSTOMER_DOC_COLUNMS = [
  { field: "quoteNumber", header: "quote_number", columnFilter: true },
  { field: "customerName", header: "name", columnFilter: true },
  { field: "birthDate", header: "d_o_b", columnFilter: true },
  { field: "policy", header: "policy", columnFilter: true },
  { field: "createdDate", header: "pol_start_date", columnFilter: true },
  { field: "expirationDate", header: "expiration_date", columnFilter: true },
  { field: "emailID", header: "email", columnFilter: true },
  { field: "uploadbtn", header: "download_doc", columnFilter: false },
  { field: "status", header: "status", columnFilter: false },
];

export const CUSTOMER_DOC_FILTER_FIELDS = [
  "quoteNumber",
  "customerName",
  "birthDate",
  "policy",
  "startDate",
  "expirationDate",
  "email",
];
export const CUSTOMER_DOC_CLICKABLE_FIELDS = ["uploadbtn"];
export const CUSTOMER_DOC_SORT_FIELD = "quoteID";
