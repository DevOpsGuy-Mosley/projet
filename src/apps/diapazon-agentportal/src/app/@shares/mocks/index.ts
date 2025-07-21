import { VechDetails } from "&app/agent-modules/models/InfoServiceDS";
import { EventEmitter } from "@angular/core";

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

export const mockMatDatepickerInput = {
  dateInput: new EventEmitter<Date>(),
  _formatValue: jasmine.createSpy("_formatValue"),
};

export const MY_DATE_FORMATS = {
  parse: { dateInput: "LL" },
  display: {
    dateInput: "LL",
    monthYearLabel: "MMM YYYY",
    dateA11yLabel: "LL",
    monthYearA11yLabel: "MMMM YYYY",
  },
};
