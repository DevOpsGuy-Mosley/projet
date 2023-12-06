// ESM
import { faker } from "@faker-js/faker";
import { customer } from "../models/user-modules";

export function createRandomCustomer(): customer {
  return {
    birthdate: faker.date.birthdate(),
    firstname: faker.person.firstName(),
    gender: "MALE",
    email: faker.internet.email(),
    idDiapazon: faker.string.numeric(),
    lastname: faker.person.lastName(),
    phone: faker.phone.number(),
    creation: faker.date.past().toString(),
  };
}

export const CUSTOMER: customer[] = faker.helpers.multiple(
  createRandomCustomer,
  {
    count: 5,
  }
);
