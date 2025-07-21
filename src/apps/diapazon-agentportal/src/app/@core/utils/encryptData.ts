import { KEYENCRYPT } from "&app/@shares/constants";
import { EncryptionService } from "../services/encryption/encryption.service";

export const encryptData = <T>(
  secapayData: T,
  encryptionService: EncryptionService,
) => {
  const secapayDataToJson = JSON.stringify(secapayData);
  const encryptedString = encryptionService.encryptString(
    secapayDataToJson,
    KEYENCRYPT,
  );

  return encryptedString;
};
