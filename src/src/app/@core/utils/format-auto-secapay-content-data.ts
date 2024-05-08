import { CustomerDS } from "&app/agent-modules/models/CustomerDS";

export interface vehicleInfoForms {
  ddnMake: string;
  txtModel: string;
  txtRegistrationno: string;
  txtChassisno: string;
  ddnCertificateProof: string;
  fileUpload: {
    content: string;
    doctype: number;
    name: string;
  }[];
}

export function formatAutoSecapaycontentData({
  newFormsValues,
  customerResp,
  viewLifeQuoteResp,
}: {
  newFormsValues: {
    // buySummaryForms: BuySummaryForms;
    vehicleInfoForms: vehicleInfoForms;
    autoSummaryForms: any;
    personalInfoForms: PersonalInfoForms;
    paySummaryForms: PaySummaryForms;
    healthDetailsForms: HealthDetailsForms;
    beneficiaryInfoForms: BeneficiaryInfoForms;
  };
  customerResp: CustomerDS;
  viewLifeQuoteResp: ViewLifeQuoteResp;
}) {
  const buypolicyDocuments = {
    files: newFormsValues.vehicleInfoForms.fileUpload,
    sign: autoSummaryForms.sign,
  };

  const inputMotorSubscriptionObj = {
    driving: {
      categorieDriving: "",
      contact: customerResp.phoneNumber,
      firstNameUserLicence: customerResp.firstName,
      lastNameUserLicence: customerResp.lastName,
      numberLicence: "",
      palceReceived: "",
      receivedDate: "",
    },
  };

  const data = {
    // buypolicyDocuments: {
    //   files: [
    //     {
    //       content: "string",
    //       doctype: 0,
    //       name: "string",
    //     },
    //   ],
    //   sign: "string",
    // },
    inputMotorSubscriptionObj: {
      registration: "string",
      markVehicle: "string",
      modelVehicle: "string",
      dateEffective: "string",
      email: "string",
      payment: {
        paymentID: "string",
        amount: 0,
        date: "string",
        status: "string",
        channelCode: "string",
      },
      motorQuotationSelected: {
        periodicity: 0,
        annexeQuotationMotor: {
          profession: "string",
          motorPower: "string",
          energy: "string",
          dmc: "string",
          valeurNeuve: 0,
          valeurVenale: 0,
          numberSeats: "string",
          bonus: "string",
          redComm: "string",
          periodicity: 0,
          motorType: 0,
          categorie: "string",
          nbrFormule: "string",
          cotationNumber: "string",
        },
        offer: {
          formules: [
            {
              garanties: [
                {
                  id: 0,
                  garantie: "string",
                  montant: 0,
                  obligatoire: 0,
                  indexGarOP: true,
                  refs: "string",
                  mttc: 0,
                  mtax: 0,
                },
              ],
              soucrivable: "string",
              soucrivableId: 0,
              primeRC: 0,
              premiumTotalPayer: 0,
              amountCEDEAO: 0,
              assistance: [
                {
                  id: 0,
                  indexAA: true,
                  assistance: "string",
                  montant: 0,
                  selectionnable: 0,
                  refs: "string",
                  mttc: 0,
                  mtax: 0,
                },
              ],
              amountFGA: 0,
              taxes: 0,
              contributingAccessory: 0,
              feesAccessory: 0,
              premiumAnnualHT: 0,
              formula: "string",
              positionId: 0,
              totalPremium: 0,
              vehiculeOption: [
                {
                  id: 0,
                  indexVE: true,
                  libelle: "string",
                  amount: 0,
                  selectable: 0,
                  refs: "string",
                  mttc: 0,
                  mtax: 0,
                },
              ],
            },
          ],
        },
        accessory: [
          {
            from: "string",
            begin: 0,
            end: 0,
            fees: 0,
          },
        ],
      },
      subscriptionType: 0,
      codeAgent: "string",
      driving: {
        categorieDriving: "string",
        contact: "string",
        firstNameUserLicence: "string",
        lastNameUserLicence: "string",
        numberLicence: "string",
        palceReceived: "string",
        receivedDate: "string",
      },
      sign: "string",
    },
    inputMotorcycleSubscriptionObj: {
      registration: "string",
      markVehicle: "string",
      modelVehicle: "string",
      dateEffective: "string",
      email: "string",
      payment: {
        paymentID: "string",
        amount: 0,
        date: "string",
        status: "string",
        channelCode: "string",
      },
      motorcycleGuaranteeSelected: {
        garantie2roues: [
          {
            acronym: "string",
            amount: 0,
            guarantee: "string",
            refs: "string",
          },
        ],
        annexeQuotationMotorcycle: {
          bonus: "string",
          cylinder: "string",
          profession: "string",
          redComm: "string",
        },
        formula: "string",
        typeClient: "string",
        premiumAnnualHT: 0,
        feesAccessory: 0,
        contributingAccessory: 0,
        taxes: 0,
        totalPremium: 0,
        amountFGA: 0,
        premiumTotalPayer: 0,
        cotationNumber: "string",
        nombreMois: "string",
        primeRC: 0,
        periodicity: 0,
      },
      subscriptionType: 0,
      codeAgent: "string",
      sign: "string",
    },
  };

  const newPaymenrValues = {
    customerEmail: customerResp?.customerdetails?.emailId || "",
    quoteid: "",
    subscriptionProductType: 0,
    productCode: lifeQuoteCalcinputsObj.productcode,
    buypolicyDocuments: buypolicyDocuments,
    inputMotorSubscriptionObj: {},
    inputMotorcycleSubscriptionObj: {},
  };

  return { newPaymenrValues };
}
