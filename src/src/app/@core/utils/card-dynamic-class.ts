export function cardDynamicClass(status: string) {
  const statusOption: { [key: string]: string } = {
    "CONTRAT ACTIF": "active-card",
    "NEXT RENEWALS": "renew-card",
    "CONTRAT UNDERWRITTEN": "mature-card",
  };

  return { statusClassValue: statusOption[status], statusValue: status };
}
