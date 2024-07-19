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
