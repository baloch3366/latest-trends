'use server';

import { signIn, signOut } from '@/auth';
import { hash } from 'bcryptjs';
import { User } from '@/lib/models/user-model';
import dbConnect from '@/lib/database/db';
import { AuthError } from 'next-auth';
import { signUpSchema, signInSchema } from '@/types/schema/validators';

//  Register + Auto‑login (no redirect error)
export async function registerUser(data: unknown) {
  const validated = signUpSchema.safeParse(data);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message };
  }

  const { name, email, password } = validated.data;

  await dbConnect();
  const existing = await User.findOne({ email });
  if (existing) {
    return { success: false, error: 'User already exists' };
  }

  const hashed = await hash(password, 10);
  await User.create({ name, email, password: hashed, role: 'user' });

  // Auto‑login using credentials provider (no server‑side redirect)
  try {
    await signIn('credentials', {
      email,
      password,
      redirect: false, 
    });
    return { success: true, autoLoggedIn: true };
  } catch {
    // Fallback in case auto‑login fails (rare)
    return { success: true, autoLoggedIn: false };
  }
}

// ✅ Manual sign‑in (used by login page)
export async function signInWithCredential(data: unknown, callbackUrl?: string) {
  const validated = signInSchema.safeParse(data);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message };
  }

  const { email, password } = validated.data;

  try {
    await signIn('credentials', { email, password, redirect: false });
    return { success: true, callbackUrl: callbackUrl ?? '/' };
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false, error: 'Invalid email or password' };
    }
    throw error;
  }
}

export async function logout() {
  await signOut({ redirectTo: '/' });
}
