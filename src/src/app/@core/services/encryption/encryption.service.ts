import { Injectable } from "@angular/core";
import { enc, AES, mode, pad } from "crypto-js";

@Injectable({
  providedIn: "root",
})
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export class EncryptionService {
  encryptString(text: string, secret: string): string {
    const key = enc.Utf8.parse(secret);
    return AES.encrypt(text, key, {
      mode: mode.ECB,
      padding: pad.Pkcs7,
    }).toString();
  }

  decryptString(ciphertext: string, key: string): string {
    const bytes = AES.decrypt(ciphertext, key);
    return bytes.toString(enc.Utf8);
  }
}
