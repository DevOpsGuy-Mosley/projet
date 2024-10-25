import {
  BeneficiaryInfoForms,
  BuySummaryForms,
  CustomerResp,
  HealthDetailsForms,
  PaySummaryForms,
  PersonalInfoForms,
  ViewLifeQuoteResp,
} from "&app/agent-modules/models";
import {
  BankInfo,
  SubscriptionProductType,
} from "&app/agent-modules/models/subscriptionDS";
import { currentPaymentType } from "./current-payment-type";

export function formatSecapaycontentPensionData({
  newFormsValues,
  customerResp,
  quoteid,
  viewLifeQuoteResp,
}: {
  newFormsValues: {
    buySummaryForms: BuySummaryForms;
    personalInfoForms: PersonalInfoForms;
    paySummaryForms: PaySummaryForms;
    healthDetailsForms: HealthDetailsForms;
    beneficiaryInfoForms: BeneficiaryInfoForms;
    contractInfoForms: { paymentfreq: number; payableamt: number };
  };
  quoteid: string;
  customerResp: CustomerResp;
  viewLifeQuoteResp: ViewLifeQuoteResp;
}) {
  const {
    paySummaryForms,
    buySummaryForms,
    healthDetailsForms,
    beneficiaryInfoForms,
    personalInfoForms,
    contractInfoForms,
  } = newFormsValues;
  const { lifeQuoteCalcObj } = viewLifeQuoteResp;

  const { lifeQuoteCalcinputsObj } = lifeQuoteCalcObj;

  const paymentType = currentPaymentType(paySummaryForms.paymentmethod);
  const payment = {
    paymentID: paySummaryForms.reeciptid,
    amount: paySummaryForms.totamt.replace(/\s/g, ""),
    date: paySummaryForms.paymnt,
    status: "SUCCESS",
    channelCode: paySummaryForms.paymentmethod,
  };

  const sign = buySummaryForms.sign.split(",")[1];

  if (personalInfoForms.iddocumentNameRecto?.content) {
    personalInfoForms.iddocumentNameRecto.content =
      personalInfoForms.iddocumentNameRecto?.content?.split(",")[1];
  }

  if (personalInfoForms.iddocumentNameVerso.content) {
    personalInfoForms.iddocumentNameVerso.content =
      personalInfoForms.iddocumentNameVerso?.content?.split(",")[1];
  }

  const healthResponses =
    healthDetailsForms?.arhealthresp?.filter(
      (value) => value.questionCode !== "",
    ) ?? [];

  const files = [
    personalInfoForms.iddocumentNameRecto,
    ...[personalInfoForms.iddocumentNameVerso],
  ];

  const insured = [
    {
      idocumentNameRecto: personalInfoForms.iddocumentNameRecto,
      idocumentNameVerso: personalInfoForms.iddocumentNameVerso,
      identityDocumentCode: personalInfoForms.iddoc,
      identityDocumentNumber: personalInfoForms.docno,
      gender: personalInfoForms.gender,
      title: personalInfoForms.title,
      firstname: personalInfoForms.firstname,
      lastname: personalInfoForms.lastname,
      phone: paySummaryForms.phoneNo,
      email: customerResp?.customerdetails?.emailId,
      birthdate: lifeQuoteCalcinputsObj.dOB,
      weight: healthDetailsForms?.numWeight,
      height: healthDetailsForms?.numHeight,
      bloodPressure: healthDetailsForms?.ddnHeartDisease,
      sign: sign,
      principal: buySummaryForms.accptFormControl,
      healthResponses: healthResponses,
    },
  ];

  const serializeContents = {
    subscriberEmail: customerResp?.customerdetails?.emailId || "",
    // planCode: lifeQuoteCalcinputsObj.plancode??80,
    planCode: 80,
    bankCode: BankInfo.BankCode,
    bankBranchCode: BankInfo.BankBranchCode,
    accountNumber: "",
    monthlyContribution: lifeQuoteCalcinputsObj.curntMonthContribution,
    annualDeathPremium: lifeQuoteCalcObj.annualdeathpremium,
    guaranteedCapital: lifeQuoteCalcinputsObj.initialContribution,
    periodicity: contractInfoForms.paymentfreq,
    durationOfContribution: lifeQuoteCalcObj.remainingYears,
    retirementAge: lifeQuoteCalcObj.lifeQuoteCalcinputsObj.retirementAge,
    insureds: insured,
    beneficiaries: beneficiaryInfoForms.beneficiariesData ?? [],
    payment: payment,
    representativeAgentCode: paySummaryForms.agencycode,
  };

  const newPaymenrValues = {
    customerEmail: customerResp?.customerdetails?.emailId || "",
    productCode: lifeQuoteCalcinputsObj.productcode,
    LifeSubscriptionRequest: serializeContents,
    amount: paySummaryForms.totamt.replace(/\s/g, ""),
    mobileNo: paySummaryForms?.phoneNo ?? "",
    buypolicyDocuments: {
      files: files,
      sign: sign,
    },
    quoteid: quoteid,
    subscriptionProductType: SubscriptionProductType.Life,
    paymentMethodType: paymentType?.type,
  };
  return { newPaymenrValues };
}
