import {
  BuySummaryForms,
  PersonalInfoForms,
  PaySummaryForms,
  HealthDetailsForms,
  CustomerResp,
  ViewprotectaQuoteResp,
} from "&app/agent-modules/models";
import { SubscriptionProductType } from "&app/agent-modules/models/subscriptionDS";

export function formatProtectatPaymetData({
  newFormsValues,
  customerResp,
  viewLifeQuoteResp,
}: {
  newFormsValues: {
    buySummaryForms: BuySummaryForms;
    personalInfoForms: PersonalInfoForms;
    paySummaryForms: PaySummaryForms;
    healthDetailsForms: HealthDetailsForms;
  };
  customerResp: CustomerResp;
  viewLifeQuoteResp: ViewprotectaQuoteResp;
}) {
  const {
    buySummaryForms,
    personalInfoForms,
    paySummaryForms,
    healthDetailsForms,
  } = newFormsValues;
  const guarancaptl = sessionStorage.getItem("guarancaptl") ?? "0";
  let artblBenificiary = [];
  if (sessionStorage.getItem("arbenificiarylife")) {
    artblBenificiary = JSON.parse(
      sessionStorage.getItem("arbenificiarylife") as string,
    );
  }

  const newPaymenrValues = {
    customerEmail: customerResp?.customerdetails?.emailId || "",
    productCode: sessionStorage.getItem("prodtcode") || "",
    quoteid: sessionStorage.getItem("quotid") || "",
    buypolicyDocuments: {
      files: [personalInfoForms?.iddocumentNameRecto],
      sign: buySummaryForms.sign,
    },
    subscriptionProductType: SubscriptionProductType.Life,

    lifeSubscriptionRequest: {
      subscriberEmail: customerResp?.customerdetails?.emailId || "",
      planCode: viewLifeQuoteResp?.plancode ?? 0,

      bankCode: "CI001",
      bankBranchCode: "10001",
      accountNumber: "",
      monthlyContribution: 0,
      annualDeathPremium:
        viewLifeQuoteResp?.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj
          .prime_annuelle ?? 0,
      guaranteedCapital: parseFloat(guarancaptl) ?? 0,
      periodicity: parseInt(buySummaryForms?.paymntfreqFormControl ?? 0),
      durationOfContribution: 0,
      retirementAge: 0,
      insureds: [
        {
          iddocumentNameRecto: personalInfoForms.iddocumentNameRecto.content,
          iddocumentNameVerso: personalInfoForms.iddocumentNameVerso.content,
          identityDocumentCode: buySummaryForms.iddocFormControl,
          identityDocumentNumber: buySummaryForms?.docnoFormControl,
          gender: buySummaryForms?.genderFormControl,
          title: personalInfoForms?.title,
          firstname: buySummaryForms?.firstnameFormControl,
          lastname: buySummaryForms?.lastnameFormControl,
          phone: customerResp?.customerdetails?.phoneNumber,
          email: customerResp?.customerdetails?.emailId,
          birthdate: customerResp?.customerdetails?.dob,
          weight: buySummaryForms.weightFormControl ?? 0,
          height: buySummaryForms.heightFormControl ?? 0,
          bloodPressure: "",
          sign: buySummaryForms.sign ?? "",
          principal: true,
          healthResponses: healthDetailsForms?.arhealthresp ?? [],
        },
      ],
      beneficiaries: artblBenificiary ?? [],
      payment: {
        paymentID: paySummaryForms?.reeciptid,
        amount: parseInt(paySummaryForms.totamt) ?? 0,
        date: paySummaryForms.paymnt ?? "",
        channelCode: paySummaryForms.paymentmethod ?? "",
        status: "SUCCESS",
      },

      representativeAgentCode: paySummaryForms.agencycode ?? "",
    },
  };
  return { newPaymenrValues };
}
