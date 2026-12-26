
import { supabase } from '../lib/supabase';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

async function apiRequest(endpoint, options = {}) {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw new Error('Unable to retrieve login session.');
  }

  const accessToken = data.session?.access_token;

  if (!accessToken) {
    throw new Error('Please sign in to continue.');
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
      ...options.headers
    }
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.detail || `Request failed (${response.status}).`
    );
  }

  return result;
}

export async function getChats() {
  return apiRequest('/api/v1/chats');
}

export async function sendMessage(message, chatId = null) {
  return apiRequest('/api/v1/messages', {
    method: 'POST',
    body: JSON.stringify({
      message,
      chat_id: chatId
    })
  });
}

export async function getMessages(chatId) {
  return apiRequest(`/api/v1/chats/${chatId}/messages`);
}

