import { ProductCode, ProductName } from "&app/agent-modules/models";
import { QuoteDetails, QuoteStatus } from "&app/agent-modules/models/QuotesDS";
import { faker } from "@faker-js/faker";

export function createRandomQuoteDetails(): QuoteDetails {
  return {
    quoteID: faker.number.int(),
    customerID: faker.number.int(),
    customerName: faker.person.fullName(),
    productName: ProductName.AZ_ASSUR_RETRAITE,
    productCode: ProductCode.AZ_ASSUR_RETRAITE,
    quoteNumber: faker.string.numeric(),
    createdDate: faker.string.numeric(),
    // guaranteedCapital:faker.finance.accountNumber(7),
    guaranteedCapital: (2000000).toString(),
    birthDate: "27/07/2024",
    emailID: "yao@gmail.com",
    expirationDate: "24/07/2024",
    orderId: "01245",
    status: QuoteStatus.PENDING,
    contratNumber: "145200",
  };
}

export const QUOTE_DETAILS: QuoteDetails[] = faker.helpers.multiple(
  createRandomQuoteDetails,
  {
    count: 27,
  },
);
