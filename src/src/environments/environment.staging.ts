// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import { env } from "./.env";

export const environment = {
  production: true,
  serverUrl: "https://dev-agportal-cqb2hebpfydsdcdf.z01.azurefd.net/",
  serverDiapazonUrl:
    "https://dev-backendmobile-hteqbxdxe7bybvd7.z01.azurefd.net/",
  sycapayUrl: "https://azci-web-portal-agent-back-end.box.africa/api/",
  devChapChapPaymentAmount: env.DEV_CHAP_CHAP_PAYMENT_AMOUNT,
  devPaymentAmount: env.DEV_PAYMENT_AMOUNT,
};
