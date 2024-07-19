import { QuoteStatus } from "&app/agent-modules/models";

export function cardDynamicClass(status: string) {
  QuoteStatus;
  const statusOption: { [key: string]: string } = {
    "CONTRAT ACTIF": "active-card",
    "NEXT RENEWALS": "renew-card",
    "CONTRAT UNDERWRITTEN": "mature-card",
    ALL: "count-total-quotes",
    ACTIVE: "count-active-quotes",
    "0": "in-progress",
    "1": "count-converted-quotes",
    "2": "buy-with-contrat",
    "3": "count-expired-quotes",
  };

  return { statusClassValue: statusOption[status], statusValue: status };
}
