export function cardDynamicClass(status: string) {
  const statusOption: { [key: string]: string } = {
    CONTRAT_ACTIF: "active-card",
    NEXT_RENEWALS: "renew-card",
    CONTRAT_UNDERWRITTEN: "mature-card",
  };

  return { statusClassValue: statusOption[status], statusValue: status };
}
