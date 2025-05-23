import { faker } from '@faker-js/faker';

export function generateFakeClient(clientType: string = 'Agency') {
  const firstName = faker.person.firstName() + ' ' + faker.string.alphanumeric(10);
  const lastName = faker.person.lastName();
  return {
    firstName,
    lastName,
    clientType
  };
}