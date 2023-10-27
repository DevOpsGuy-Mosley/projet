export interface UserModule {
  active: string;
  codeAgency: string;
  codedp: string;
  exp:number;
  iat:number;
  nameagent: string;
  nameid: string;
  nbf: number;
  nomPS: string;
  phone:string;
  typeAgent:string;
}

export interface Language {
    label: string;
    value: string;
  }