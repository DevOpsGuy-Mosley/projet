import { Errors } from "./commonDS";

export interface CustomerDS {
    customerID: number;
    title: string;
    firstName: string;
    lastName: string;
    emailId: string;
    phoneNumber: string;
    pushMessageIdentifier: string;
    adminComment: string;
    applanguage: string;
    dob: string;
    diapazonID: string;
    oSvrson: string; 
}



export interface CustomerReq {
    customerId: number;
}

export interface CustomerResp {
    customerdetails: CustomerDS;
    apistatus: boolean;
    apiErrorDtls: Errors;
}