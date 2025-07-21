export const LEAD_COLUNMS = [
  { field: "firstName", header: "fst_name", columnFilter: true },
  { field: "lastName", header: "lst_name", columnFilter: true },
  { field: "phoneNumber", header: "phno", columnFilter: true },
  { field: "emailID", header: "mail", columnFilter: true },
  { field: "dateforContact", header: "date_contact", columnFilter: true },
  { field: "timeforContact", header: "time_contact", columnFilter: false },
  { field: "productInterested", header: "pdt_intrstd", columnFilter: true },
  { field: "view", header: "details", columnFilter: false },
  { field: "status", header: "status", columnFilter: false },
];
export const LEAD_FILTER_FIELDS = [
  "firstName",
  "lastName",
  "phoneNumber",
  "emailID",
  "productInterested",
  "dateforContact",
];
export const LEAD_CLICKABLE_FIELDS = ["view"];
export const LEAD_SORT_FIELD = "leadID";
