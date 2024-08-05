export const CUSTOMER_COLUNMS = [
  { field: "firstname", header: "name", columnFilter: true },
  { field: "birthdate", header: "d_o_b", columnFilter: true },
  { field: "get_quot", header: "quotess", columnFilter: false },
  { field: "qry", header: "qry", columnFilter: false },
  { field: "cnsltr", header: "info_client", columnFilter: false },
  { field: "transfer", header: "transfer", columnFilter: false },
];
export const CUSTOMER_FILTER_FIELDS = [
  "firstname",
  "lastname",
  "email",
  "phone",
];
export const CUSTOMER_CLICKABLE_FIELDS = [
  "get_quot",
  "qry",
  "cnsltr",
  "transfer",
];
export const CUSTOMER_SORT_FIELD = "idDiapazon";

export const CUSTOMER_QUERY_COLUNMS = [
  { field: "requestID", header: "rqst_id", columnFilter: true },
  { field: "customerName", header: "name", columnFilter: true },
  { field: "requestDate", header: "rqst_dt", columnFilter: false },
  { field: "phoneNumber", header: "pho_no", columnFilter: false },
  { field: "customerEmail", header: "mail", columnFilter: false },
  { field: "view", header: "view", columnFilter: false },
  { field: "status", header: "status", columnFilter: false },
];
export const CUSTOMER_QUERY_FILTER_FIELDS = ["name", "mail", "cnsltr"];
export const CUSTOMER_QUERY_CLICKABLE_FIELDS = ["view"];
export const CUSTOMER_QUERY_SORT_FIELD = "requestID";
