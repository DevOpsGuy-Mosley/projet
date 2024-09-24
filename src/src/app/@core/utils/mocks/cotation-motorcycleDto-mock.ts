import {
  CotationMotorcycleDto,
  CotationMotorcycleResp,
} from "&app/agent-modules/models/chap-chap.model";

export const cotationMotorcycleDtoMockData: CotationMotorcycleDto = {
  customerEmail: "Kouamejustin01@gmail.com",
  inputsMotorcycle: {
    email: "Kouamejustin01@gmail.com",
    profession: "OFFICIAL",
    cylinder: "C51_99",
    typeClient: "LAST_CUSTOMER",
    periodicity: "QUARTERLY",
    seniority: "ONE_YEAR",
    effectiveDate: "2024-09-28",
    authorClaim: "NO",
  },
  inputsChapChapMotorCycle: {
    cylinder: "",
    periodicity: "",
    effectiveDate: "",
    identifiant: "",
    nomProprietaire: "",
    prenomsProprietaire: "",
    telephone: "",
    marque: "",
    modele: "",
    emailAgent: "",
  },
};

export const cotationMotorcycleMockResp: CotationMotorcycleResp = {
  garantie2roues: [
    {
      guarantee: "RESPONSABILITÉ CIVILE",
      acronym: "RC",
      refs: "G-001",
      amount: 4888,
    },
    {
      guarantee: "DÉFENSE ET RECOURS",
      acronym: "DF",
      refs: "G-002",
      amount: 176,
    },
  ],
  typeClient: "NOUVEAU CLIENT",
  formula: "TIERS SIMPLE",
  premiumAnnualHT: 5064,
  feesAccessory: 1000,
  contributingAccessory: 0,
  taxes: 879,
  totalPremium: 6943,
  amountFGA: 98,
  primeRC: 4888,
  premiumTotalPayer: 7041,
  periodicity: "QUARTERLY",
  nombreMois: "3 Mois",
  annexeQuotationMotorcycle: {
    profession: "FONCTIONNAIRE / SALARIÉ",
    cylinder: "DE 51 À 99",
    bonus: "10%",
    bonusCible: "10%",
    redComm: "35%",
  },
  cotationNumber: "DP19116Q2R",
};
