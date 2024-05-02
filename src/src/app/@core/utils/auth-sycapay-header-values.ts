import { AutheSycapayHeader } from "&app/@shares/models/sycapay";

export function authSycapayHeaderValues(headerValues: AutheSycapayHeader) {
  return {
    merchandid: headerValues.merchandid ?? "XXXXXXXXX",
    apiKey: headerValues.apiKey ?? "XXXXXXXXXXX",
    requestDataFormat: headerValues.requestDataFormat ?? "JSON",
    responseDataFomat: headerValues.responseDataFomat ?? "JSON",
  };
}
