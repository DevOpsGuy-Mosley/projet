import { QuoteStatus } from "&app/agent-modules/models";

export const QOUTES_HEADING_CARDS_DATA = [
  {
    label: "total_quot",
    value: 0,
    type: QuoteStatus.ALL,
  },
  { label: "quote_active", value: 0, type: QuoteStatus.ACTIVE },
  { label: "pending_simulation", value: 0, type: QuoteStatus.PENDING },
  { label: "convertd_quot", value: 0, type: QuoteStatus.BUY_WITHOUT_CONTRAT },
  { label: "paid_simulation", value: 0, type: QuoteStatus.BUY_WITH_CONTRAT },
  { label: "exp_quote", value: 0, type: QuoteStatus.EXPIRED },
];

export const QUOTES_TABLE_COLUNMS = [
  { field: "quoteID", header: "quoteno", columnFilter: true },
  { field: "customerName", header: "cust_name", columnFilter: true },
  { field: "productName", header: "product", columnFilter: false },
  { field: "createdDate", header: "quote_gen", columnFilter: true },
  { field: "expirationDate", header: "expiration_date", columnFilter: false },
  { field: "viewcnslt", header: "viewdtls", columnFilter: true },
  { field: "buy", header: "buy", columnFilter: false },
  { field: "status", header: "status", columnFilter: false },
];
export const QUOTES_TABLE_FILTER_FIELDS = [
  "customerName",
  "quoteID",
  "productName",
  "createdDate",
  "expirationDate",
];
export const QUOTES_TABLE_CLICKABLE_FIELDS = ["viewcnslt", "buy"];
export const QUOTES_TABLE_SORT_FIELD = "quoteID";

// export const CONTRACT_DURETION = [
//   { labe: "for_1year" , value:"ZERO_YEAR"},
//   { labe: "for_1year" , value:"ZERO_YEAR"},
//   { labe: "for_1year" , value:"ZERO_YEAR"},
//   { labe: "for_1year" , value:"ZERO_YEAR"},
//   { labe: "for_1year" , value:"ZERO_YEAR"},
//   { labe: "for_1year" , value:"ZERO_YEAR"},
//    { labe: "for_1year" , value:"ZERO_YEAR"},
// ];
