// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import { env } from "./.env";

export const environment = {
  production: false,
  serverUrl: "https://dev-agportal-cqb2hebpfydsdcdf.z01.azurefd.net/",
  // serverDiapazonUrl:
  //   "https://dev-backendmobile-hteqbxdxe7bybvd7.z01.azurefd.net/",
  serverDiapazonUrl:
    "https://dev-backendmobile-hteqbxdxe7bybvd7.z01.azurefd.net/",
  // serverDiapazonUrl: "http://localhost:8085/", //image backend romaric
  // serverUrl: "http://localhost:8080/",
  sycapayUrl: "https://dev.sycapay.net/api/",
  devChapChapPaymentAmount: env.DEV_CHAP_CHAP_PAYMENT_AMOUNT,
  devPaymentAmount: env.DEV_PAYMENT_AMOUNT,
};
