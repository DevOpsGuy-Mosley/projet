import { Errors } from "./commonDS";

export interface AZProductSubConcludeReq {
  customerEmail: string;
  quoteID: string;
}

export interface AZProductSubConcludeResp {
  apiStatus: boolean;
  apiErrorDtls: Errors;
}
