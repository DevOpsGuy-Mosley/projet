export function getSegnority(value: string) {
  const segnority: { [key: string]: string } = {
    ZERO_YEAR: "for_1year",
    ONE_YEAR: "sinc_1year",
    "2year": "TWO_YEARS",
    "3year": "FOUR_YEARS",
    "4year": "CPLUS350",
    "5year": "FIVE_YEARS",
    more_5yr: "MORE_THAN_FIVE_YEARS",
  };
  return segnority[value];
}

export function getTypeCustomer(value: string) {
  const customerStatus: { [key: string]: string } = {
    NEW_CUSTOMER: "new_customer",
    LAST_CUSTOMER: "last_customer",
  };
  return customerStatus[value];
}
