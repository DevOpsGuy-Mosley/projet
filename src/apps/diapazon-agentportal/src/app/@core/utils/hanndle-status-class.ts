export function StatusClass(status: string) {
  let statusClassValue = "";
  let statusValue = "New";
  const statusOption: { [key: string]: string } = {
    Interested: "interested-status",
    Waiting: "waiting-status",
    Reflecting: "reflecting-status",
    Abandoned: "abondoned-status",
    "Lead Converted": "lead-converted-status",
    "Not Interested": "not-interested-status",
    New: "status-new",
  };
  if (statusOption[status]) {
    statusClassValue = statusOption[status];
    statusValue = status;
  } else {
    statusClassValue = statusOption["New"];
  }

  return { statusClassValue, statusValue };
}
