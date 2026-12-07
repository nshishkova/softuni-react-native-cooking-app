let currentSession = null;
const listeners = new Set();

export function getSession() {
  return currentSession;
}

export function setSession(session) {
  currentSession = session;
}

export function saveSession(session, reason = "refreshed") {
  currentSession = session;

  listeners.forEach(listener => listener(session, reason));
}

export function expireSession() {
  saveSession(null, "expired");
}

// Returns a function that stops listening
export function onSessionChange(listener) {
  listeners.add(listener);

  return () => listeners.delete(listener);
}
