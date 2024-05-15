export function getDateFormatString(_locale: string): string {
  if (_locale === "en-GB") {
    return "YYYY-MM-DD";
  } else if (_locale === "fr") {
    return "DD-MM-YYYY";
  }
  return "";
}

export function dateFormat(dobString: string, isLead: boolean, datepipe: any) {
  let formattedDate = "";
  if (dobString && isLead) {
    const parts = dobString.split("-");
    if (parts.length === 3) {
      formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
    } else {
      console.error("Invalid date string format:", dobString);
    }
  } else {
    formattedDate = datepipe.transform(dobString, "yyyy-MM-dd");
  }
  return formattedDate;
}
