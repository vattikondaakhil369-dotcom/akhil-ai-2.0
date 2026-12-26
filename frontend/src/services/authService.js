
import { supabase } from '../lib/supabase';

export async function signInWithGoogle() {
  const redirectUrl = import.meta.env.DEV
    ? window.location.origin
    : 'https://akhilai1.netlify.app';

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: redirectUrl
    }
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut({
    scope: 'global'
  });

  if (error) {
    throw error;
  }
}

export async function getCurrentSession() {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  return data.session;
}

export function listenToAuthChanges(callback) {
  const { data } = supabase.auth.onAuthStateChange(
    (event, session) => callback(event, session)
  );

  return data.subscription;
}
