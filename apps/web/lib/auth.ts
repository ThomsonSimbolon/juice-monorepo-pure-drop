import bcrypt from 'bcryptjs';
import { Role } from '@juice/shared';

export * from './auth-token';

/**
 * Hash password with bcrypt.
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Compare plain text password with hashed password.
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Known default demo users for development and fallback simulation.
 */
export const DEMO_USERS: Record<string, { id: string; email: string; fullName: string; role: Role; password: string }> = {
  'admin@puresip.com': {
    id: 'usr_admin_default',
    email: 'admin@puresip.com',
    fullName: 'Store Admin',
    role: 'admin',
    password: 'password123'
  },
  'operator@puresip.com': {
    id: 'usr_operator_dan',
    email: 'operator@puresip.com',
    fullName: 'Dan Barista (Store #01)',
    role: 'operator',
    password: 'password123'
  },
  'alex.courier@puresip.com': {
    id: 'usr_courier_alex',
    email: 'alex.courier@puresip.com',
    fullName: 'Alex Rivera (Eco Bike #04)',
    role: 'courier',
    password: 'password123'
  },
  'emma.wellness@example.com': {
    id: 'usr_emma_default',
    email: 'emma.wellness@example.com',
    fullName: 'Emma Watson',
    role: 'customer',
    password: 'password123'
  }
};
