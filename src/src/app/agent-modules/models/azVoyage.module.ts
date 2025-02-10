export enum AZ_VOYAGE_TYPE_QUOTE {
  FOR_YOURSELF = "FOR_YOURSELF",
  FOR_A_THIRD_PARTY = "FOR_A_THIRD_PARTY",
}

export type AzVoyageTypeQuote = AZ_VOYAGE_TYPE_QUOTE;

export interface QuotesAzVoyageCalcQuoteDTO {
  email: string;
  typeQuote: AzVoyageTypeQuote;
  dateDepart: string;
  dateRetour: string;
  dateNaissance: string;
  paysDestination: string;
}

export interface QuotesAzVoyageCalcQuoteResp {
  numDevis: string;
  destination: string;
  typeDestination: string;
  pays: string;
  dateDepart: string;
  dateArrive: string;
  dateExpiration: string;
  periodeValidite: string;
  dateNaissance: string;
  dureVoayage: number;
  ageAssure: number;
  plafondGarantiesEuro: string;
  plafondGarantiesCfa: string;
  dureeCommerciale: string;
  dureeExpirationCommerciale: string;
  primeTTC: number;
  dateSuppression: string;
  garantiesIncluses: { garantie: string }[];
}

export interface VoyageSaveQuoteDTO {
  productCode: number;
  email: string;
  productName: string;
  planName: string;
  planCode: number;
  quoteData: QuotesAzVoyageCalcQuoteResp;
}
