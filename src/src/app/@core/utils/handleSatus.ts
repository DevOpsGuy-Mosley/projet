export function handleStatus(status: string) {
  let statusClassValue = "";
  let statusValue = "0";
  const statusOption: { [key: string]: string } = {
    "0": "in-progress",
    "1": "buy-without-contrat",
    "2": "buy-with-contrat",
    "3": "expired",
    act: "active-status",
    renew: "renew-status",
    mature: "mature-status",
    "Lead Converted": "converted",
    Reflecting: "reflecting",
    Interested: "interested",
    "Customer Exists": "converted",
    "Not Interested": "not-interested",
    Abandoned: "abandoned",
  };
  if (statusOption[status]) {
    statusClassValue = statusOption[status];
    statusValue = status;
  } else {
    statusClassValue = statusOption["0"];
  }

  return { statusClassValue, statusValue };
}
