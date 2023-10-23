import { faker } from '@faker-js/faker';
import { customer } from '../models/user-modules';
import { LeadsModels } from '&app/agent-modules/models/LeadsDS';


export function createRandomLeadsList(): LeadsModels {
  return {
    comments:faker.company.catchPhraseDescriptor(),
    companyName: faker.company.name(),
    dateforContact: faker.phone.number(),
    dob: faker.company.buzzVerb(),
    emailID:faker.internet.email(),
    estimatedMonthlyBudget: faker.finance.accountNumber(7),
    firstContactDate: "10-20-2023",
    firstName: faker.person.firstName(),
    languagePreference: "fr",
    lastName:faker.person.lastName(),
    lastRecallDate:faker.date.weekday(),
    leadID: faker.finance.accountNumber(3),
    maritalStatus: "Marie",
    nameOtherInsurer:  faker.person.fullName(),
    nextRenewal: "",
    numberChildrenCharge: "",
    otherInsurer: "",
    phoneNumber: faker.phone.number(),
    productInterested:  "",
    productInterested1: "",
    productInterested2: "",
    productInterested3: "",
    productOtherInsurer: "",
    profession: faker.person.jobType(),
    property: "",
    sex : faker.person.gender(),
    status: "Abandoned",
    timeforContact : "",
    title: ""
  };
}

export const LEADS_LIST: LeadsModels[] = faker.helpers.multiple(createRandomLeadsList, {
  count: 5,
});


