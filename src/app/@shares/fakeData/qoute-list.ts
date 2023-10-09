import { QuoteDetails } from '&app/agent-modules/models/QuotesDS';
import { faker } from '@faker-js/faker';



export function createRandomQuoteDetails(): QuoteDetails {
  return {
    quoteID:faker.number.int(),
    customerID:faker.number.int(),
    customerName:faker.person.fullName(),
    productName:"AZ Assur Protecta",
    productCode:faker.number.int(),
    quoteNumber: faker.string.numeric(),
    createdDate:  faker.string.numeric(),
    guaranteedCapital:faker.finance.accountNumber(7),
  };
}

export const QUOTE_DETAILS: QuoteDetails[] = faker.helpers.multiple(createRandomQuoteDetails, {
  count: 5,
});