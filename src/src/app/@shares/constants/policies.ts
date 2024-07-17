export const CARDS_DATA = [
  {
    label: "act_pol",
    value: 0,
    type: "CONTRAT_ACTIF",
  },
  { label: "near_renew", value: 0, type: "NEXT_RENEWALS" },
  { label: "mature_pol", value: 0, type: "CONTRAT_UNDERWRITTEN" },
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
