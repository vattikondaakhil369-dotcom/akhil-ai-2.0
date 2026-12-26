
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { useAuth } from './contexts/AuthContext';
import {
  signInWithGoogle,
  signOut
} from './services/authService';

import {
  getChats,
  getMessages,
  sendMessage
} from './services/api';

import './App.css';

function App() {
  const { user, loading } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const [chats, setChats] = useState([]);
  const [chatsLoading, setChatsLoading] = useState(true);
  const [chatsError, setChatsError] = useState('');

  const [messages, setMessages] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [sending, setSending] = useState(false);
  const [loadingChatId, setLoadingChatId] = useState(null);

  const messagesEndRef = useRef(null);

  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split('@')[0] ||
    'User';

  const avatarUrl =
    user?.user_metadata?.avatar_url ||
    user?.user_metadata?.picture ||
    null;

  const firstLetter =
    displayName.trim().charAt(0).toUpperCase() || 'U';


  // Load conversation history.
  async function refreshChats() {
    try {
      setChatsError('');

      const result = await getChats();

      setChats(result.chats || []);

    } catch (err) {
      setChatsError(
        err.message || 'Unable to load conversations.'
      );
    }
  }


  // Load conversations when the user signs in.
  useEffect(() => {
    if (!user?.id) {
      setChats([]);
      setChatsLoading(false);
      return;
    }

    let cancelled = false;

    async function loadChats() {
      try {
        setChatsLoading(true);
        setChatsError('');

        const result = await getChats();

        if (!cancelled) {
          setChats(result.chats || []);
        }

      } catch (err) {
        if (!cancelled) {
          setChatsError(
            err.message || 'Unable to load conversations.'
          );
        }

      } finally {
        if (!cancelled) {
          setChatsLoading(false);
        }
      }
    }

    loadChats();

    return () => {
      cancelled = true;
    };

  }, [user?.id]);


  // Scroll to the latest message.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages, sending]);


  // Google sign-in.
  async function handleGoogleSignIn() {
    try {
      setError('');
      setSigningIn(true);

      await signInWithGoogle();

    } catch (err) {
      setError(err.message || 'Google sign-in failed.');
      setSigningIn(false);
    }
  }


  // Sign out.
  async function handleSignOut() {
    try {
      setError('');

      await signOut();

    } catch (err) {
      setError(err.message || 'Unable to sign out.');
    }
  }


  // Create a new chat in the interface.
  function handleNewChat() {
    if (sending || loadingChatId) return;

    setDraft('');
    setError('');
    setMessages([]);
    setActiveChatId(null);
    setSidebarOpen(false);
  }


  // Switch to an existing conversation.
  async function handleSelectChat(chatId) {
    if (sending || loadingChatId) return;

    if (chatId === activeChatId) {
      setSidebarOpen(false);
      return;
    }

    try {
      setError('');
      setLoadingChatId(chatId);

      const result = await getMessages(chatId);

      setMessages(result.messages || []);
      setActiveChatId(result.chat.id);
      setDraft('');
      setSidebarOpen(false);

    } catch (err) {
      setError(
        err.message || 'Unable to load this conversation.'
      );

    } finally {
      setLoadingChatId(null);
    }
  }


  // Send a message.
  async function handleSendMessage(event) {
    event?.preventDefault();

    const messageText = draft.trim();

    if (!messageText || sending || loadingChatId) return;

    setError('');
    setDraft('');
    setSending(true);

    const temporaryMessage = {
      id: `temp-${Date.now()}`,
      role: 'user',
      content: messageText
    };

    setMessages((previous) => [
      ...previous,
      temporaryMessage
    ]);

    try {
      const result = await sendMessage(
        messageText,
        activeChatId
      );

      setActiveChatId(result.chat.id);

      setMessages((previous) => [
        ...previous.filter(
          (message) => message.id !== temporaryMessage.id
        ),
        result.user_message,
        result.assistant_message
      ]);

      await refreshChats();

    } catch (err) {
      setError(
        err.message || 'Unable to send your message.'
      );

      await refreshChats();

    } finally {
      setSending(false);
    }
  }


  // Send message using Enter.
  function handleComposerKeyDown(event) {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      handleSendMessage();
    }
  }


  // Authentication loading screen.
  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner" />
        Loading Akhil AI...
      </div>
    );
  }


  // Google sign-in screen.
  if (!user) {
    return (
      <main className="auth-page">
        <section className="auth-card">

          <div className="brand-mark">A</div>

          <h1>Akhil AI</h1>

          <p className="subtitle">
            Your personal AI assistant
          </p>

          <div className="welcome-section">
            <h2>Welcome</h2>
            <p>Sign in to continue to Akhil AI.</p>
          </div>

          <button
            className="google-button"
            onClick={handleGoogleSignIn}
            disabled={signingIn}
          >
            <span className="google-icon">G</span>
            {signingIn ? 'Connecting...' : 'Continue with Google'}
          </button>

          {error && (
            <p className="error-message">{error}</p>
          )}

          <p className="privacy-note">
            Your conversations will be saved securely to your account.
          </p>

        </section>
      </main>
    );
  }


  return (
    <div className="app-shell">

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}


      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>

        <div className="sidebar-top">

          <div className="sidebar-brand">
            <div className="brand-mark">A</div>
            <span>Akhil AI</span>
          </div>

          <button
            className="icon-button close-sidebar"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            ×
          </button>

        </div>


        {/* New chat button */}
        <button
          className="new-chat-button"
          onClick={handleNewChat}
          disabled={sending || Boolean(loadingChatId)}
        >
          <span>＋</span>
          New chat
        </button>


        {/* Conversation history */}
        <div className="history-section">

          <p className="history-heading">
            Your conversations
          </p>

          {chatsLoading ? (

            <div className="empty-history">
              Loading conversations...
            </div>

          ) : chatsError ? (

            <div className="empty-history">
              {chatsError}
            </div>

          ) : chats.length === 0 ? (

            <div className="empty-history">
              Your conversations will appear here.
            </div>

          ) : (

            <div className="conversation-list">

              {chats.map((chat) => (

                <div
                  className={`conversation-item ${
                    activeChatId === chat.id
                      ? 'active-conversation'
                      : ''
                  } ${
                    loadingChatId === chat.id
                      ? 'loading-conversation'
                      : ''
                  }`}
                  key={chat.id}
                  title={chat.title}
                  onClick={() => handleSelectChat(chat.id)}
                  role="button"
                  tabIndex={
                    sending || loadingChatId ? -1 : 0
                  }
                  aria-current={
                    activeChatId === chat.id
                      ? 'page'
                      : undefined
                  }
                  aria-disabled={
                    sending || Boolean(loadingChatId)
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === 'Enter' ||
                      event.key === ' '
                    ) {
                      event.preventDefault();
                      handleSelectChat(chat.id);
                    }
                  }}
                >

                  <span className="conversation-icon">
                    ▤
                  </span>

                  <span className="conversation-title">
                    {chat.title || 'New chat'}
                  </span>

                  {loadingChatId === chat.id && (
                    <span className="conversation-loading">
                      ...
                    </span>
                  )}

                </div>

              ))}

            </div>

          )}

        </div>


        {/* Sidebar footer */}
        <div className="sidebar-footer">

          <div className="user-info">

            {avatarUrl && !avatarFailed ? (

              <img
                className="user-avatar"
                src={avatarUrl}
                alt="Profile"
                onError={() => setAvatarFailed(true)}
              />

            ) : (

              <div className="user-avatar avatar-fallback">
                {firstLetter}
              </div>

            )}

            <div className="user-details">

              <span className="user-name">
                {displayName}
              </span>

              <span className="user-email">
                {user.email || 'Signed in'}
              </span>

            </div>

          </div>

          <button
            className="signout-button"
            onClick={handleSignOut}
          >
            Sign out
          </button>

        </div>

      </aside>


      {/* Main chat area */}
      <main className="chat-main">

        <header className="chat-header">

          <div className="header-left">

            <button
              className="icon-button menu-button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              ☰
            </button>

            <span className="header-brand">
              Akhil AI
            </span>

          </div>

        </header>


        <section
          className={`chat-content ${
            messages.length > 0
              ? 'chat-content-with-messages'
              : ''
          }`}
        >

          {/* Welcome screen */}
          {messages.length === 0 ? (

            <div className="welcome-content">

              <div className="welcome-logo">A</div>

              <h1>Hello, {displayName}.</h1>

              <h2>What can I help you with?</h2>

              <p>
                Ask questions, explore ideas, solve problems,
                or write code.
              </p>

            </div>

          ) : (

            /* Messages */
            <div className="messages-container">

              {messages.map((message) => (

                <div
                  className={`message-row ${
                    message.role === 'user'
                      ? 'user-message-row'
                      : 'assistant-message-row'
                  }`}
                  key={message.id}
                >

                  <div className="message-bubble">

                    <div className="message-role">
                      {message.role === 'user'
                        ? 'You'
                        : 'Akhil AI'}
                    </div>

                    <div className="message-text">

                      {message.role === 'assistant' ? (

                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                        >
                          {message.content || ''}
                        </ReactMarkdown>

                      ) : (

                        message.content

                      )}

                    </div>

                    {message.model_used && (

                      <div className="message-model">
                        Model: {message.model_used}
                      </div>

                    )}

                  </div>

                </div>

              ))}


              {/* Typing indicator */}
              {sending && (

                <div className="message-row assistant-message-row">

                  <div className="message-bubble">

                    <div className="message-role">
                      Akhil AI
                    </div>

                    <div className="typing-indicator">
                      <span />
                      <span />
                      <span />
                    </div>

                  </div>

                </div>

              )}


              <div ref={messagesEndRef} />

            </div>

          )}


          {/* Message composer */}
          <div className="composer-container">

            <div className="message-composer">

              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={handleComposerKeyDown}
                placeholder="Message Akhil AI..."
                rows={1}
                disabled={sending || Boolean(loadingChatId)}
              />

              <button
                className="send-button"
                onClick={handleSendMessage}
                disabled={
                  !draft.trim() ||
                  sending ||
                  Boolean(loadingChatId)
                }
                aria-label="Send message"
                title="Send message"
              >
                {sending ? '…' : '↑'}
              </button>

            </div>

            <p className="composer-note">
              Akhil AI can make mistakes. Verify important information.
            </p>

            {error && (
              <p className="error-message">{error}</p>
            )}

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;
