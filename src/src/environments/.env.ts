import packageJson from "../../package.json";

export const env: { [s: string]: string | null } = {
  npm_package_version: packageJson.version,
  PACKAGE_VERSION: packageJson.version,
  KEYENCRYPT: "mGGd4A0X5HZnu6IY9F0ZVKMTmaKOBKHf",
  DEV_SERVER_URL: "https://dev-agportal-cqb2hebpfydsdcdf.z01.azurefd.net/",
  PROD_SERVER_URL: "https://espace-agentdiapazon.allianz-ci.com/",
  DEV_CHAP_CHAP_PAYMENT_AMOUNT: "100",
  DEV_PAYMENT_AMOUNT: "100",
};
