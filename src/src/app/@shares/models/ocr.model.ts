export interface OcrDataDto {
  customerID: number;
  emailID: string;
  filesUpload: {
    content: string;
    doctype: number;
    name: string;
  };
  ocrDataType: OcrDataType;
}

export interface OcrDataCNI {
  ocrDataType: OcrDataType;
  dateOfExpiry: string;
  placeofBirth: string;
  issuingStateName: string;
  surnameAndGivenNames: string;
  ageAtIssue: string;
  documentNumber: string;
  personalNumber: string;
  sex: string;
  dateOfIssue: string;
  height: string;
  dateOfBirth: string;
  surname: string;
  givenNames: string;
  profession: string;
  nationality: string;
  mrzStrings: string;
}

export enum OcrDataType {
  PASSEPORT = 0,
  CNI = 1,
  CNI_OLD_FORMAT = 2,
  CARTE_GRISE_AUTO = 3,
  CARTE_GRISE_MOTO = 4,
  DRIVING_LICENSE = 5,
}

export interface OcrDataDrivingLicenseInfo {
  ocrDatas: {
    ocrDataType: OcrDataType;
    dlClass: string;
    placeofBirth: string;
    issuingStateName: string;
    dateOfIssue: string;
    placeOfIssue: string;
    surnameAndGivenNames: string;
    documentNumber: string;
    dateOfBirth: string;
    surname: string;
    givenNames: string;
  };
}

export interface OcrDataVehicleRegistrationDoc {
  ocrDatas: {
    ocrDataType: number;
    regCertCarModel: string;
    numberOfSeats: string;
    issuingStateName: string;
    documentNumber: string;
    personalNumber: string;
    regCertCarType: string;
    regCertRegNumber: string;
    dateOfIssue: string;
    regCertCarColor: string;
    regCertCarMark: string;
    fuelType: string;
    firstIssueDate: string;
    regCertBodyType: string;
    engineVolume: string;
    enginePower: string;
  };
}
