import { PaymentMethodeType } from "&app/@shares/constants";
import { InputsMotorcycleDto } from "../../models/NonLifeQuoteDs";
import { Errors } from "../../models/commonDS";

export interface CotationMotorcycleDto {
  periodicity?: string;
  customerEmail: string;
  inputsMotorcycle: InputsMotorcycleDto;
  inputsChapChapMotorCycle: {
    cylinder: string;
    periodicity: string;
    effectiveDate: string;
    identifiant: string;
    nomProprietaire: string;
    prenomsProprietaire: string;
    telephone: string;
    marque: string;
    modele: string;
    emailAgent: string;
  };
}

export interface SaveBeforePaymentChapChapMotorDto {
  cotationNumber: string;
}

export interface CotationMotorcycleResp {
  amountFGA: number;
  annexeQuotationMotorcycle: AnnexeQuotationMotorcycle;
  contributingAccessory: number;
  cotationNumber: string;
  feesAccessory: number;
  formula: string;
  garantie2roues: Garantie2roues[];
  nombreMois: string;
  periodicity: string;
  premiumAnnualHT: number;
  premiumTotalPayer: number;
  primeRC: number;
  taxes: number;
  totalPremium: number;
  typeClient: string;
}

export interface AnnexeQuotationMotorcycle {
  bonus: string;
  bonusCible: string;
  cylinder: string;
  profession: string;
  redComm: string;
}

export interface Garantie2roues {
  acronym: string;
  amount: number;
  guarantee: string;
  refs: string;
}

export interface SubscriptionMotorcycleDto {
  CustomerEmail: string;
  ProductCode: string;
  quoteid: string;
  InputsChapChapSuscription: {
    numeroCotation: string;
    email: string;
    payment: {
      paymentID: string;
      amount: number;
      date: string;
      channelCode: string;
      status: string;
    };
  };
}

export type ChapChapSaveBeforPaymentDto = {
  inputsChapChapSuscription: {
    numeroCotation: string;
    email: string;
    payment: {
      paymentID: string;
      amount: number;
      date: string;
      status: string;
      channelCode: string;
    };
  };
  CustomerEmail: string;
} & CotationMotorcycleResp;

export interface ChapChapSaveBeforPaymentResp {
  details: {
    orderID: string;
    ussdOrange: string;
    ussdMtn: string;
  };
  apiStatus: boolean;
  apiErrorDtls: Errors;
}

export interface Payment {
  paymentID: string;
  amount: number;
  date: string;
  channelCode: PaymentMethodeType;
  status: string;
}

export interface SubscriptionMotorcycleResp {
  contractInformation: {
    productCode: number;
    contractNumber: string;
  };
  message: {
    code: string;
    description: string;
  };
}

export interface RegisterAccountChapChapDto {
  agentCode: string;
  email: string;
  phone: string;
}

export interface RegisterAccountChapChapResp {
  email: string;
  idDiapazon: string;
  phone: string;
}
