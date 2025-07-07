export interface ProductsModel {
  otherProducts: string[];
  primeProducts: string[];
}
export interface ProductsItem {
  category: string;
  productCode: number;
  productKey: string;
  productName: string;
}

export interface Products {
  directProducts: {
    funeral: ProductsItem[];
    saving: ProductsItem[];
  };
}

export enum ProductName {
  AZ_ASSURE_PROTECT = "AZ ASSUR PROTECTA",
  AZ_EPARGNE_RETRAITE = "AZ EPARGNE RETRAITE",
  ALLIANZ_VIE = "ALLIANZ VIE",
  ALLIANZ_AF_SER = "ALLIANZ AF.SER.",
  MTN_RETRAITE_COMPLEMENTAIRE = "MTN RETRAITE COMPLEMENTAIRE",
  AVENIR_RETRAITE = "AVENIR RETRAITE",
  AZ_ASSUR_RETRAITE = "AZ ASSUR RETRAITE",
  AZENLIFE = "AZENLIFE",
  AZ_ASSUR_ETUDES = "AZ ASSUR ETUDES",
  AZ_ASSUR_SOLIDAS = "AZ ASSUR SOLIDAS",
  AZ_ASSUR_AUTO = "AZ ASSUR AUTO",
  AZ_ASSUR_MOTOR = "AZ ASSUR MOTOR",
  AZ_ASSUR_APA = "AZ ASSUR APA",
  AZ_ASSUR_VOYAGE = "Assurance-Voyage",
  MOLO_MOLO = "MOLO-MOLO",
}

export enum ProductKey {
  AZ_ASSURE_PROTECT = "63_4__9",
  AZ_EPARGNE_RETRAITE = "107_8__",
  AZ_ASSUR_ETUDES = "48_3_1_1",
  AZ_ASSUR_SOLIDAS = "56_2_5_",
  AZ_ASSUR_AUTO = "na",
  // AZ_ASSUR_MOTOR = "AZ ASSUR MOTOR",
  // AZ_ASSUR_APA_key = "na",
  AZ_ASSUR_RETRAITE = "30_1__",
  // AZ_ASSUR_VOYAGE = "AZ_ASSUR_VOYAGE",
  // AZ_ASSUR_VOYAGE = "AZ ASSUR VOYAGE",
}

export enum ProductCode {
  AZ_ASSURE_PROTECT = 11,
  AZ_EPARGNE_RETRAITE = 1,
  ALLIANZ_VIE = 4,
  MTN_RETRAITE_COMPLEMENTAIRE = 43,
  AZ_ASSUR_RETRAITE = 12,
  AZENLIFE = 16,
  AZ_ASSUR_ETUDES = 91,
  AZ_ASSUR_SOLIDAS = 92,
  AZ_ASSUR_AUTO = 500,
  AZ_ASSUR_MOTOR = 505,
  AZ_ASSUR_APA = 510,
  NEW_FORMULARS_AUTO = 0,
  NEW_FORMULARS_AUTOS = 600,
  ASSUR_VOYAGE = 1658,
  MOLO_MOLO = 95,
}

export const PRODUCTS_VALUES = [
  { code: 11, label: "AZ Assur Protecta" },
  { value: "MP001", label: "YUP", type: 1 },
  { code: 1, label: "AZ EPARGNE RETRAITE" },
  { value: 91, label: "AZ ASSUR ETUDES", type: 3 },
  // { value: "MP003", label: "CHEQUE", type: 3 },
  // { value: "MP004", label: "ESPECE", type: 4 },
];

export enum SUBSCRIPTION_PRODUCT_TYPE {
  Life = 0,
  Motor = 1,
  MotorCycle = 2,
  APA = 3,
  AutoRenewal = 4,
  SaveLife = 5,
  SaveAuto = 6,
  SaveAPA = 7,
  PunctualPayThirdParty = 8,
  PunctualPayMyContract = 9,
  CHAP_CHAP_MOTOCYCLE = 10,
  ASSUR_VOYAGE = 11,
  MOLO_MOLO = 12,
  CHAP_CHAP_AUTO = 13,
}
