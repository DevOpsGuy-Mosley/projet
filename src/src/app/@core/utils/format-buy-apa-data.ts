import { CustomerResp, ViewapaQuoteResp } from "&app/agent-modules/models";
import {
  PolicyContractnoApaData,
  BuypolicyDocuments,
  InputApa,
} from "&app/agent-modules/models/subscriptionDS";

export function formatBuyApaData({
  newFormsValues,
  customerResp,
  viewQuoteResp,
  datePay,
}: {
  newFormsValues: any;
  customerResp: CustomerResp;
  viewQuoteResp: ViewapaQuoteResp;
  datePay: string;
}): PolicyContractnoApaData {
  const {
    buySummaryForms,
    paySummaryForms,
    personalInfoForms,
    beneficiaryInfoForms,
  } = newFormsValues;
  const { apaquoteValuesObj } = viewQuoteResp;
  const buypolicyDocuments: BuypolicyDocuments = {
    files: [
      personalInfoForms.iddocumentNameRecto,
      personalInfoForms.iddocumentNameVerso,
    ],
    sign: buySummaryForms.sign,
  };

  const amount = Number(paySummaryForms.amtFormControl.replace(/\s/g, ""));

  const paymentValue = {
    paymentID: paySummaryForms.reeciptidFormControl ?? "",
    amount: amount,
    date: datePay,
    status: "SUCCESS",
    channelCode: paySummaryForms.paymentmethodFormControl,
  };

  const inputAPA: InputApa = {
    email: customerResp?.customerdetails?.emailId ?? "",
    payment: paymentValue,
    apaUnderwriter: apaquoteValuesObj.tarificateurAPAObj,
    sign: buySummaryForms.sign,
    typeBeneficiaire: buySummaryForms.benfFormControl,
    beneficiaries: beneficiaryInfoForms.artblBenificiary,
    codeAgent: buySummaryForms.agentFormControl ?? "",
  };

  const newPaymenrValues: PolicyContractnoApaData = {
    customerEmail: customerResp?.customerdetails?.emailId ?? "",
    productCode: viewQuoteResp.productcode,
    subscriptionProductType: 3,
    buypolicyDocuments: buypolicyDocuments,
    inputAPA: inputAPA,
    quoteid: sessionStorage.getItem("quotid") || "",
  };

  return newPaymenrValues;
}
