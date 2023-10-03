// ESM
import { PolicyDetails } from '&app/agent-modules/models/AgentPoliciesDS';
import { faker } from '@faker-js/faker';
import { customer } from '../models/user-modules';


export function createRandomCustomer(): customer {
  return {
    birthdate: faker.date.birthdate(),
    firstname:faker.person.firstName(),
    gender: faker.person.sex(),
    email: faker.internet.email(),
    idDiapazon:faker.string.numeric(),
    lastname: faker.person.lastName(),
    phone:faker.phone.number(),
    creation: faker.date.past(),
  };
}

export const CUSTOMER: customer[] = faker.helpers.multiple(createRandomCustomer, {
  count: 5,
});


//     phone: "0125487569",
//     creation: "any;"