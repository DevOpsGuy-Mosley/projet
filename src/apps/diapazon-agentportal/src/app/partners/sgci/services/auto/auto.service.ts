import { ApiService } from "&app/@core/services/api.service";
import { NewAutoQuotationResp } from "&app/agent-modules/models";
import { Injectable } from "@angular/core";
import { map } from "rxjs";
import {
  GetContractDTO,
  SaveBeforePaymentSGCIAuto,
  SaveQuoteDTO,
  SGCIAutoCalculateQuote,
  SGCIAutoQuote,
  SgciPartnerGenerateToken,
  SgciPartnerGenerateTokenDto,
  SGCIViewAutoQuoteRep,
} from "../../modules/auto.modules";
import { environment } from "&env/environment";
import { KEYENCRYPT } from "&app/@shares/constants";
import { EncryptionService } from "&app/@core/services/encryption/encryption.service";

@Injectable({
  providedIn: "root",
})
export class AutoService {
  endPoint = "api/partner-sgci/auto";
  endPointPartenair = "api/partner";

  url: string = environment.serverDiapazonUrl;

  contractDTO: GetContractDTO;

  constructor(
    private apiService: ApiService,
    private encryptionService: EncryptionService,
  ) {}

  postSGCIAutoQuoteCalc(data: SGCIAutoCalculateQuote) {
    return this.apiService
      ._post<
        SGCIAutoCalculateQuote,
        NewAutoQuotationResp
      >(`${this.endPoint}/cal-quote`, data, this.url)
      .pipe(map((responses) => responses));
  }

  postSGCIAutoQuoteSave(data: SaveQuoteDTO) {
    const SGCIAutoQuoteSaveEncrypted = this.encryptData(data);
    return this.apiService
      ._post<
        { data: string },
        NewAutoQuotationResp
      >(`${this.endPoint}/save-quote`, { data: SGCIAutoQuoteSaveEncrypted }, this.url)
      .pipe(map((responses) => responses));
  }

  postSGCIViewAutoQuote(data: SGCIViewAutoQuoteRep) {
    return this.apiService
      ._post<
        SGCIViewAutoQuoteRep,
        SGCIAutoQuote
      >(`${this.endPoint}/view-quote`, data, this.url)
      .pipe(map((responses) => responses));
  }

  sgciPartnerGenerateToken() {
    const data = {
      partnerApiKey: "BFI8IB21rtKKbYd@SUpGn#Fq!7X",
      userFullName: "test name",
      userEmail: "pkouadio@box.africa",
      userPhone: "0001020304",
    };
    return this.apiService
      ._post<
        SgciPartnerGenerateTokenDto,
        SgciPartnerGenerateToken
      >(`${this.endPointPartenair}/generate-token`, data, this.url)
      .pipe(map((responses) => responses));
  }

  encryptData(secapayData: any) {
    const secapayDataToJson = JSON.stringify(secapayData);
    const encryptedString = this.encryptionService.encryptString(
      secapayDataToJson,
      KEYENCRYPT,
    );

    return encryptedString;
  }

  postSGCISaveBeforePay(paymentDAta: SaveBeforePaymentSGCIAuto) {
    return this.apiService
      ._post<
        SaveBeforePaymentSGCIAuto,
        any
      >(`${this.endPointPartenair}-Subscription/save-before-pay`, paymentDAta, this.url)
      .pipe(map((responses) => responses));
  }

  getContract(getContractData: GetContractDTO) {
    return this.apiService
      ._post<
        GetContractDTO,
        any
      >(`${this.endPointPartenair}-Subscription/get-contract`, getContractData, this.url)
      .pipe(map((responses) => responses));
  }

  get contractData() {
    return this.contractDTO;
  }

  set contractData(values: GetContractDTO) {
    this.contractDTO = values;
  }
}
