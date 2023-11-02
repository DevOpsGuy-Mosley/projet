export interface CustomerDTO {
    idDiapazon:string
    idCardType: string,
    idNumber: string,
    firstname: string,
    gender:string,
    lastname: string,
    birthdate: string,
    birthplace: string,
    phone:string,
    email: string,
    accountNumber: number,
    agentCode: string,
    address: string,
    profession: string,
    employer: string,
    matrimonialstatus: "Single"|"Married"|"Divorced",
    postalAddress: string,
    rib: string
}