import { ApiService } from "&app/@core/services/api.service";
import { OcrDataDto, OcrDataVehicle } from "&app/@shares/models/ocr.model";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { environment } from "&env/environment";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { map } from "rxjs/operators";

interface RegistrationDocument extends OcrDataVehicle {
  filesUpload: Files;
}

@Injectable({
  providedIn: "root",
})
export class OcrService {
  ocrDataEndpoint = "api/OcrData";

  url: string = environment.serverDiapazonUrl;
  defaultRegistrationDocumentData = {
    ocrDataType: 0,
    regCertCarModel: "",
    numberOfSeats: "",
    issuingStateName: "",
    documentNumber: "",
    personalNumber: "",
    regCertCarType: "",
    regCertRegNumber: "",
    dateOfIssue: "",
    regCertCarColor: "",
    regCertCarMark: "",
    fuelType: "",
    firstIssueDate: "",
    regCertBodyType: "",
    engineVolume: "",
    enginePower: "",
    filesUpload: { content: "", doctype: 0, name: "" },
  };

  registrationDocumentSuject = new BehaviorSubject<RegistrationDocument>(
    this.defaultRegistrationDocumentData,
  );
  registrationDocument$: Observable<OcrDataVehicle & { filesUpload: Files }> =
    this.registrationDocumentSuject.asObservable();

  constructor(private apiService: ApiService) {}

  postOcrData<T>(data: OcrDataDto) {
    return this.apiService
      ._post<
        OcrDataDto,
        T
      >(`${this.ocrDataEndpoint}/StartOcrProcess`, data, this.url)
      .pipe(map((responses) => responses));
  }
}
