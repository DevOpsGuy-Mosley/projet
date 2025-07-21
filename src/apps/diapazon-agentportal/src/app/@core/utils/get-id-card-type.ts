import { IDCardType } from "&app/agent-modules/models/commonDS";

export function getIdCardType(idCardType: number) {
  const idCardTypeMap: { [key: number]: string } = {
    [IDCardType.CNI]: "CNI",
    [IDCardType.PASSPORT]: "PASSPORT",
    [IDCardType.PERMIS]: "PERMIS",
    [IDCardType.ATTESTATION]: "ATTESTATION",
    [IDCardType.NON_DEFINI]: "NON_DEFINI",
  };

  return idCardTypeMap[idCardType];
}
