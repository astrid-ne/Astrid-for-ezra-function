import { faker } from '@faker-js/faker/locale/en_US'; 


export interface TestUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string
}

export function generateEzraTestUser(): TestUser {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const phoneNumber = faker.string.numeric(10);
  const timestamp = Date.now();
  
  return {
    firstName,
    lastName,
    // Unique email with timestamp to avoid staging collisions
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}+qa${timestamp}@example.com`,
    phoneNumber: phoneNumber,
    password: generateEzraCompliantPassword()
  };
}

function generateEzraCompliantPassword(): string {
  // Guaranteed compliant: A(lower)(digit)(symbol) + 6 random chars
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  let password = 'Aa1!'; // Meets all base requirements
  
  // Add 6 more random chars (total 10)
  for (let i = 0; i < 6; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }
  
  // Shuffle to avoid sequential patterns
  return password.split('').sort(() => Math.random() - 0.5).join('');
}
