import { Errors } from "./commonDS";

export interface SubmitQueryReq {
    customerEmail: string;
    agentEmail: string;
    agentId: string;
    customerQuery: string;
    queriesType: AdviceQueriesType;
    sLACategory: SLAMasterCategoryType;
}

export interface QuoteBuyData {
    customerName: string;
    productName: string;
    quoteID: number;
    customerID: number;
    emailID: string;
    productCode: number;
    guaranteedCapital: string;
  }

export interface SubmitaQueryResp {
    apiStatus: boolean;
    querySubmittedStatus: boolean;
    apiErrorDtls: Errors;
}

export enum AdviceQueriesType {
    Heldesk = 0,
    Agent = 1,
    AddContractHeldesk = 2,
    PolicyComplaint = 3
}

export enum SLAMasterCategoryType {
    ACCIDENT = 0,
    AddPolicy = 1,
    AUTO = 2,
    FUNERAL = 3,
    Information = 4,
    MOTO = 5,
    SAVING = 6,
    Complaint = 7
}

export interface SLAMasterDetails {
    iD: number;
    slaPeriod: number;
    orangeAlert: number;
    redAlert: number;
    category: string;
    operation: string;
    subtype: string;
    email: string;
}

export interface AttachmentInfo {
    attachmentBase64: string;
    attachmentName: string;
    attachmentType: string;
}

export interface SubscriberRequestDS {
    notifiedServiceDesk: string;
    updatedBy: string;
    pushNotified: string;
    lastStatusChangedDate: string;
    comments: string;
    customerComments: string;
    status: string;
    requestYear: number;
    requestDate: number;
    sLAEndYear: number;
    sLAEndMonth: number;
    sLAEndDate: number;
    sLAEndTime: string;
    orangeAlert: string;
    requestMonth: number;
    redAlert: string;
    phoneNumber: string;
    customerID: string;
    requestID: number;
    requestedDate: string;
    requestCategory: string;
    subCategory: string;
    requestsTypeMasterID: number;
    mainTypeEnglish: string;
    customerName: string;
    subtypeEnglish: string;
    emailIDSend: string;
    docIndexNo: number;
    docIndexName: string;
    sLA: string;
    product: string;
    policyNo: string;
    attachments: string;
    attachmentArray: AttachmentInfo[];
}