// ESM
import { PolicyDetails } from "&app/agent-modules/models/AgentPoliciesDS";
import { faker } from "@faker-js/faker";

import boolean from "@fakerjs/boolean";

export function createRandomPolicies(): PolicyDetails {
  return {
    annualPremium: faker.number.int(),
    accessoryFees: faker.number.int(),
    contractNumber: faker.string.numeric(),
    email: faker.internet.email(),
    contributorFees: faker.number.int(),

    customer: {
      birthdate: faker.date.birthdate(),
      firstname: faker.person.firstName(),
      gender: faker.person.sex(),
      email: faker.internet.email(),
      idDiapazon: faker.string.numeric(),
      lastname: faker.person.lastName(),
      phone: faker.phone.number(),
      creation: faker.date.past().toString(),
    },

    dateEndEffect: faker.date.soon(),
    dateOfEffect: faker.date.past(),
    expiration: faker.date.future(),
    formula: faker.string.alpha(),
    id: faker.number.int(),
    nonLifeProduct: boolean(),
    periodicity: faker.date.month(),

    policyStatus: {
      active: boolean(),
      code: faker.number.int(),
      codeAalis: faker.finance.currencyCode(),
      codeArchipel: faker.finance.currencyCode(),
      creation: faker.date.past().toString(),
      id: faker.number.int(),
      label: faker.helpers.fake("CONTRAT ACTIF"),
    },

    prime: faker.number.int(),
    tax: faker.number.int(),
    typeProduct: faker.string.alpha(),

    productModel: {
      id: faker.number.int(),
      label: faker.string.alpha(),
      active: boolean(),
      productType: undefined,
      operationEntity: undefined,
      adhesionFees: faker.number.int(),
      acquisitionFees: faker.number.int(),
      code: faker.number.int(),
    },
  };
}

export const POLICIES: PolicyDetails[] = faker.helpers.multiple(
  createRandomPolicies,
  {
    count: 5,
  },
);
