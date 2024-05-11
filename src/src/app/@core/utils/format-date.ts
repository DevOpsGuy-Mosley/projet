export function getDateFormatString(_locale: string): string {
  if (_locale === "en-GB") {
    return "YYYY-MM-DD";
  } else if (_locale === "fr") {
    return "DD-MM-YYYY";
  }
  return "";
}
