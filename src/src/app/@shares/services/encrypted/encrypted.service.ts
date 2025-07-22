import { EncryptionService } from "&app/@core/services/encryption/encryption.service";
import { KEYENCRYPT } from "&app/@shares/constants";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class EncryptedService<T> {
  constructor(private encryptionService: EncryptionService) {}

  encryptData(secapayData: T) {
    const secapayDataToJson = JSON.stringify(secapayData);
    const encryptedString = this.encryptionService.encryptString(
      secapayDataToJson,
      KEYENCRYPT,
    );

    return encryptedString;
  }
}
