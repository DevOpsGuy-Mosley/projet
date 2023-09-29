import { Errors } from "../agent-modules/models/commonDS";

export interface AgentLoginResp {
    registerd: boolean;
    apiStatus: boolean;
    apiErrorDtls: Errors;
    paymentFlag:boolean;
    agentDtls: RepresentativeAgentDto;
}

export interface AgentActivateResp {
    oTPSend: boolean;
    apiStatus: boolean;
    apiErrorDtls: Errors;
}

export interface agentLoginReq {
    emailID: string;
    phoneNumber: string;
    agnetCode:string;
}

export interface GenerateOTPInfo {
    otpType: ContactInfoType;
    userID: number;
    emailID: string;
    phoneNumber: string;
}

export enum ContactInfoType {
    Email = 0,
    Phone = 1
}

export interface ValidateOtpReq {
    otpType: ContactInfoType;
    agentID: number;
    emailID: string;
    phoneNumber: string;
    otp: string;
    agnetCode:string;
}

export interface ValidateOtpResp {
    otpStatus: boolean;
    apiStatus: boolean;
    apiErrorDtls: Errors;
    token:string
}

export class RepresentativeAgentDto {
    id: number;
    codedp: string;
    nameagent: string;
    phone: string;
    email: string;
    typeAgent: string;
    active: boolean;
    nomPS: string;
    codeAgency: string;
}