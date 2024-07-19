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
