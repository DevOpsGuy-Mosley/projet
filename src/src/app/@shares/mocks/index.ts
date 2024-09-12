import { VechDetails } from "&app/agent-modules/models/InfoServiceDS";

export const userInfosMock = {
  active: "true",
  nameagent: "yao kouame",
  nameid: "yaokouame@gmail.con",
  typeAgent: "AGENT MANDATAIRE",
  codedp: "12345",
  reseauPaiement: "",
  numeroPaiement: "",
};

export const vehicleDetailsMock: VechDetails = {
  apistatus: true,
  vehicleDtls: [{ make: "xxx", model: ["model1", "model2"] }],
  apiErrorDtls: {
    errorrCode: "null",
    actualError: "null",
    errorrTitle: "null",
    errorrMessage: "null",
  },
};
