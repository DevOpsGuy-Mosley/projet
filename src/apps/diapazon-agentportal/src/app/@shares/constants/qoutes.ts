import { QuoteStatus } from "&app/agent-modules/models";
import { Vehicle } from "&app/agent-modules/models/InfoServiceDS";
import {
  Files,
  Payment,
  Driving,
  Underwriter,
} from "&app/agent-modules/models/subscriptionDS";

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

export const DEFAULT_FILES: Files = {
  content: "",
  doctype: 0,
  name: "",
};

export const DEFAULT_PAYMENT: Payment = {
  paymentID: "",
  amount: 0,
  date: "",
  status: "",
  channelCode: "",
};

export const DEFAULT_DRIVING: Driving = {
  categorieDriving: "",
  contact: "",
  firstNameUserLicence: "",
  lastNameUserLicence: "",
  numberLicence: "",
  palceReceived: "",
  receivedDate: "",
};

export const DEFAULT_VEHICLE: Vehicle = {
  make: "",
  model: [""],
};

export const UNDERWRITER: Underwriter = {
  address: "",
  birthdate: "",
  birthplace: "",
  email: "",
  employer: "",
  firstname: "",
  gender: "M",
  idCardType: "",
  idNumber: "",
  lastname: "",
  phone: "",
  postalAddress: "",
  profession: "",
  rib: "",
  structure: "",
  title: "",
};

export const CLAIMS_TYPE = [{ value: "AUTO", label: "Automobile" }];
