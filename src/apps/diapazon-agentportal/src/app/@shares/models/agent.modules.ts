export interface Agent {
  active: boolean;
  agence: Agence;
  codeaalis: string;
  codeabs: number;
  codearchipel: string;
  codedp: string;
  creation: string;
  email: string;
  id: number;
  lastUpdate: string;
  nameagent: string;
  nomPS: string;
  phone: string;
  synchronisation: string;
  synchronisationStatus: boolean;
  toSynchronise: boolean;
  typeAgent: string;
}

export interface Agence {
  active: boolean;
  codePs: string;
  creation: string;
  id: number;
  lastUpdate: string;
  pointService: string;
  synchronisationStatus: boolean;
}

export enum DateTypeFormat {
  FR = "fr",
  EN = "en",
}

export interface HeadingCardData {
  label: string;
  value: number;
  type: string;
}
