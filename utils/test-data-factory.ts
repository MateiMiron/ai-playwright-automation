import { faker } from '@faker-js/faker';

let counter = 0;
const uid = () => `${Date.now()}-${process.pid}-${counter++}`;

/**
 * Generate a unique task with faker data + timestamp suffix.
 * The timestamp makes each item searchable and identifiable in parallel runs.
 */
export function createTask(overrides: Partial<{ title: string; priority: string; description: string }> = {}) {
  const id = uid();
  return {
    title: overrides.title ?? `${faker.hacker.verb()} ${faker.hacker.noun()}-${id}`,
    priority: overrides.priority ?? faker.helpers.arrayElement(['High', 'Medium', 'Low']),
    description: overrides.description ?? faker.lorem.sentence(),
  };
}

/**
 * Generate a unique contact with faker data + timestamp suffix.
 */
export function createContact(overrides: Partial<{ name: string; email: string; phone: string; company: string }> = {}) {
  const id = uid();
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  return {
    name: overrides.name ?? `${firstName} ${lastName}-${id}`,
    email: overrides.email ?? `${firstName.toLowerCase()}.${lastName.toLowerCase()}-${id}@${faker.internet.domainName()}`,
    phone: overrides.phone ?? faker.phone.number({ style: 'national' }),
    company: overrides.company ?? faker.company.name(),
  };
}

/**
 * Generate a unique search key that can be embedded in test data names.
 * Use this when a test needs 2+ items sharing a searchable marker and 1+ items without it.
 */
export function createSearchKey(prefix = 'srch') {
  return `${prefix}${uid()}`;
}
