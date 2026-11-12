import { randomUUID } from 'node:crypto';

export interface User {
  name: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export function createUser(): User {
  const suffix = randomUUID().replace(/-/g, '').slice(0, 12);

  return {
    name: `Capstone ${suffix}`,
    email: `capstone.${suffix}@example.com`,
    password: `Qa-${suffix}-Safe!`,
    firstName: 'Capstone',
    lastName: 'Customer',
    address: '555 Maryville University Dr',
    state: 'Missouri',
    city: 'St. Louis',
    zipcode: '63141',
    mobileNumber: '3145550100',
  };
}
