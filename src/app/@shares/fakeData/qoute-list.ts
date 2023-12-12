import { QuoteDetails } from "&app/agent-modules/models/QuotesDS";
import { faker } from "@faker-js/faker";

export function createRandomQuoteDetails(): QuoteDetails {
  return {
    quoteID: faker.number.int(),
    customerID: faker.number.int(),
    customerName: faker.person.fullName(),
    productName: "AZ Assur Retraite",
    productCode: 12,
    quoteNumber: faker.string.numeric(),
    createdDate: faker.string.numeric(),
    // guaranteedCapital:faker.finance.accountNumber(7),
    guaranteedCapital: (2000000).toString(),
  };
}

export const QUOTE_DETAILS: QuoteDetails[] = faker.helpers.multiple(
  createRandomQuoteDetails,
  {
    count: 5,
  },
);
