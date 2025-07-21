import { PAYMENT_METHODS } from "&app/@shares/constants";
import {
  BeneficiaryInfoForms,
  BuySummaryForms,
  CustomerResp,
  HealthDetailsForms,
  PaySummaryForms,
  PersonalInfoForms,
  ViewLifeQuoteResp,
} from "&app/agent-modules/models";
import { SubscriptionProductType } from "&app/agent-modules/models/subscriptionDS";

export function formatSecapaycontentData({
  newFormsValues,
  customerResp,
  viewLifeQuoteResp,
}: {
  newFormsValues: {
    buySummaryForms: BuySummaryForms;
    personalInfoForms: PersonalInfoForms;
    paySummaryForms: PaySummaryForms;
    healthDetailsForms: HealthDetailsForms;
    beneficiaryInfoForms: BeneficiaryInfoForms;
  };
  customerResp: CustomerResp;
  viewLifeQuoteResp: ViewLifeQuoteResp;
}) {
  const { paySummaryForms, buySummaryForms, beneficiaryInfoForms } =
    newFormsValues;
  const { lifeQuoteCalcObj } = viewLifeQuoteResp;

  const { lifeQuoteCalculatedValuesObj, lifeQuoteCalcinputsObj } =
    lifeQuoteCalcObj;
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
    amount: paySummaryForms.totamt,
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
    deathPremium: lifeQuoteCalcObj.annualdeathpremium,
    permanentDisabilityPremium: "",
    medicalExpensesPremium: "",
    annualPremium: "",
    accessoryCompany: "",
    tax: lifeQuoteCalculatedValuesObj.quoteReferenceValuesObj.tX_TAXE,
    premiumPaid: 0,
    effectiveDate:
      lifeQuoteCalcObj.lifeQuoteCalcinputsObj.contributionStartDate,
    endDate: "",
    cotationNumber: "",
    ageSouscripteur: lifeQuoteCalcObj.actualAge,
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
    productCode: lifeQuoteCalcinputsObj.productcode,
    subscriptionProductType: SubscriptionProductType.Life,
    buypolicyDocuments: buypolicyDocuments,
    inputAPA: inputApa,
    quoteid: quoteId,
  };

  const newPaymenrValues = {
    customerEmail: customerResp?.customerdetails?.emailId || "",
    productCode: lifeQuoteCalcinputsObj.productcode,
    serializeContents: serializeContents,
    amount: paySummaryForms.totamt,
    mobileNo: paySummaryForms?.phoneNo ?? "",
    subscriptionProductType: SubscriptionProductType.Life,
    paymentMethodType: paymentType?.type,
  };
  return { newPaymenrValues };
}
