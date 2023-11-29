import { faker } from "@faker-js/faker";
import { customer } from "../models/user-modules";
import { QueriesDetails } from "&app/agent-modules/models/InfoServiceDS";

export function createRandomQueriesDetails(): QueriesDetails {
  return {
    requestID: faker.string.numeric(),
    requestDate: faker.date.past(),
    category: faker.string.alpha(),
    subCategory: faker.string.alpha(),
    customerName: faker.person.fullName(),
    customerEmail: faker.internet.email(),
    status: faker.string.alpha(),
    phoneNumber: faker.phone.number(),
    customerQuery: faker.string.alpha(),
  };
}

export const QUERISlIST: QueriesDetails[] = faker.helpers.multiple(
  createRandomQueriesDetails,
  {
    count: 5,
  }
);
