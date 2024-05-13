import { PAYMENT_METHODS } from "&app/@shares/constants";
import {
  PersonalInfoForms,
  PaySummaryForms,
  HealthDetailsForms,
  BeneficiaryInfoForms,
  CustomerResp,
  ViewprotectaQuoteResp,
} from "&app/agent-modules/models";

export function formatSycapayProtectatLifeQuote({
  newFormsValues,
  customerResp,
  viewLifeQuoteResp,
}: {
  newFormsValues: {
    buySummaryForms: any;
    personalInfoForms: PersonalInfoForms;
    paySummaryForms: PaySummaryForms;
    healthDetailsForms: HealthDetailsForms;
    beneficiaryInfoForms: BeneficiaryInfoForms;
  };
  customerResp: CustomerResp;
  viewLifeQuoteResp: ViewprotectaQuoteResp;
}) {
  const { paySummaryForms, buySummaryForms, beneficiaryInfoForms } =
    newFormsValues;
  const { protectaCalcObjresp } = viewLifeQuoteResp;

  const { lifeQuoteProtectaQouteCalcsobj } = protectaCalcObjresp;
  const quoteId = sessionStorage.getItem("quotid");

  const paymentType = PAYMENT_METHODS.find(
    (paymentMethod) => paymentMethod.value === paySummaryForms.paymentmethod,
  );

  const buypolicyDocuments = {
    files: [
      {
        recto: buySummaryForms.iddocumentNameRecto,
        verso: buySummaryForms.iddocumentNameVerso,
      },
    ],
    sign: buySummaryForms.sign,
  };

  const payment = {
    paymentID: paySummaryForms.reeciptid,
    amount: paySummaryForms.totamt.replace(/\s/g, ""),
    date: paySummaryForms.paymnt,
    status: "SUCCESS",
    channelCode: paySummaryForms.paymentmethod,
  };

  const apaUnderwriter = {
    categorySP: "",
    classSP: "",
    deathCapital: "",
    disabilityCapital: "",
    medicalFees: "",
    deathPremium: "",
    permanentDisabilityPremium: "",
    medicalExpensesPremium: "",
    annualPremium: lifeQuoteProtectaQouteCalcsobj.prime_annuelle,
    accessoryCompany: "",
    tax: lifeQuoteProtectaQouteCalcsobj.quoteReferenceValuesObj.tX_TAXE,
    premiumPaid: 0,
    effectiveDate: buySummaryForms.dateEffective,
    endDate: buySummaryForms.dateDue,
    cotationNumber: "",
    ageSouscripteur: lifeQuoteProtectaQouteCalcsobj.age_act,
  };

  const inputApa = {
    email: customerResp?.customerdetails?.emailId,
    payment: payment,
    apaUnderwriter: apaUnderwriter,
    sign: buySummaryForms.sign,
    typeBeneficiaire: beneficiaryInfoForms.beneficiary,
    beneficiaries: beneficiaryInfoForms.beneficiariesData,
    codeAgent: paySummaryForms.agencycode,
  };

  const serializeContents = {
    customerEmail: customerResp?.customerdetails?.emailId || "",
    productCode: viewLifeQuoteResp.productcode,
    subscriptionProductType: lifeQuoteProtectaQouteCalcsobj.subscriptionType,
    buypolicyDocuments: buypolicyDocuments,
    inputAPA: inputApa,
    quoteid: quoteId,
  };

  const newPaymenrValues = {
    customerEmail: customerResp?.customerdetails?.emailId || "",
    productCode: viewLifeQuoteResp.productcode,
    serializeContents: serializeContents,
    amount: paySummaryForms.totamt.replace(/\s/g, ""),
    mobileNo: paySummaryForms?.phoneNo ?? "",
    subscriptionProductType: lifeQuoteProtectaQouteCalcsobj.subscriptionType,
    paymentMethodType: paymentType?.type,
  };
  return { newPaymenrValues };
}
