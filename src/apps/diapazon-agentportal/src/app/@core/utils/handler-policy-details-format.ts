import {
  PolicyDetails,
  PolicyDetailsToTableData,
  PolicyStatusEnum,
} from "&app/agent-modules/models";
import { DatePipe } from "@angular/common";
import { formatToStandartDate } from "./format-date";

interface CardsData {
  label: string;
  value: number;
  type: PolicyStatusEnum;
}

export function handlerPolicyDetailsFormat(
  data: string | PolicyDetails[],
  datepipe: DatePipe,
) {
  let PoliciesToTableData: PolicyDetailsToTableData[] = [];
  let policyDetailsList: PolicyDetails[];

  if (typeof data === "string") {
    policyDetailsList = JSON.parse(data);
  } else {
    policyDetailsList = data;
  }

  policyDetailsList.map((value: PolicyDetails) => {
    if (value.customer?.birthdate !== null && value.customer?.birthdate) {
      value.customer.birthdate = formatToStandartDate(
        value?.customer?.birthdate,
        datepipe,
      ) as string;
    }

    value.dateOfEffect = formatToStandartDate(
      value.dateOfEffect,
      datepipe,
    ) as string;

    value.dateEndEffect = formatToStandartDate(
      value.dateEndEffect,
      datepipe,
    ) as string;

    return value;
  });

  //   this.activecount = policyDetailsList.length;
  policyDetailsList = policyDetailsList.sort(
    (a: { id: any }, b: { id: any }) => Number(b.id) - Number(a.id),
  );

  policyDetailsList.forEach((value: PolicyDetails) => {
    PoliciesToTableData = handlePoliciesToTableData(value);
  });

  return { PoliciesToTableData, policyDetailsList };
}

export function handlePoliciesToTableData(policyDetails: PolicyDetails) {
  let policyDetailsToTable: PolicyDetailsToTableData[] = [];
  let status = "";
  if (policyDetails.policyStatus.label) {
    status =
      policyDetails.policyStatus.label === PolicyStatusEnum.ACTIF
        ? "act"
        : policyDetails.policyStatus.label === PolicyStatusEnum.UNDERWRITTEN
          ? "mature"
          : PolicyStatusEnum.RENEWALS
            ? "renew"
            : "";
  } else {
    status =
      policyDetails?.status === PolicyStatusEnum.ACTIF
        ? "act"
        : policyDetails?.status === PolicyStatusEnum.UNDERWRITTEN
          ? "mature"
          : PolicyStatusEnum.RENEWALS
            ? "renew"
            : "";
  }

  const newData = {
    id: policyDetails.id ?? 0,
    contractNumber: policyDetails?.contractNumber ?? "",
    dateOfEffect: (policyDetails?.dateEndEffect as string) ?? "",
    dateEndEffect: (policyDetails?.dateOfEffect as string) ?? "",
    idDiapazon: policyDetails?.customer?.idDiapazon ?? "",
    nonLifeProduct: policyDetails?.nonLifeProduct,
    productModelCode: policyDetails?.productModel?.code,
    status: status,
    expiration: (policyDetails?.expiration as string) ?? "",
    productModel: policyDetails?.productModel?.label ?? "",
    fullname:
      `${policyDetails?.customer?.firstname}  ${policyDetails?.customer?.lastname}` ??
      "",
    firstname: policyDetails?.customer?.firstname ?? "",
    lastname: policyDetails?.customer?.lastname ?? "",
    birthdate: (policyDetails?.customer?.birthdate as string) ?? "",
    phone: policyDetails?.customer?.phone ?? "",
    email: policyDetails?.customer?.email ?? "",
  };

  policyDetailsToTable = [...policyDetailsToTable, ...[newData]];
  return policyDetailsToTable;
}

export function filterPoliciesDetails(
  policyDetailsList: PolicyDetails[],
  cardsData: CardsData[],
) {
  const contractActif = policyDetailsList.filter(
    (policy) => policy.policyStatus.label === PolicyStatusEnum.ACTIF,
  );

  const nextRenewals = policyDetailsList.filter(
    (policy) => policy.policyStatus.label === PolicyStatusEnum.RENEWALS,
  );

  const contractUnderWritten = policyDetailsList.filter(
    (policy) => policy.policyStatus.label === PolicyStatusEnum.UNDERWRITTEN,
  );

  const activecount = contractActif.length;
  const renewalcount = nextRenewals.length;
  const maturecount = contractUnderWritten.length;

  const cardsDatas = handleCardsData({
    cardsData,
    activecount,
    renewalcount,
    maturecount,
  });

  return { contractActif, nextRenewals, contractUnderWritten, cardsDatas };
}

export function handleCardsData({
  cardsData,
  activecount,
  renewalcount,
  maturecount,
}: {
  cardsData: CardsData[];
  activecount: number;
  renewalcount: number;
  maturecount: number;
}) {
  cardsData.map((value) => {
    if (value.type === PolicyStatusEnum.ACTIF) {
      return (value.value = activecount);
    } else if (value.type === PolicyStatusEnum.RENEWALS) {
      return (value.value = renewalcount);
    } else if (value.type === PolicyStatusEnum.UNDERWRITTEN) {
      return (value.value = maturecount);
    }
    return value;
  });

  return cardsData;
}
