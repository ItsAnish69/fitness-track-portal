export interface MemberUser {
  id: string;
  name: string;
  email: string;
  plan: string | null;
  avatarUrl?: string | null;
}

export interface MembershipRecord {
  id: string;
  planName: string;
  createdAt: string;
}

export interface BookingRecord {
  id: string;
  trainerName: string;
  requestType: string;
  preferredTime: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: MemberUser;
}

export interface MemberProfileResponse {
  user: MemberUser;
  memberships: MembershipRecord[];
  bookings: BookingRecord[];
}

let inMemoryToken: string | null = null;

export function setAuthToken(token: string | null): void {
  inMemoryToken = token;
}

export function getAuthToken(): string | null {
  return inMemoryToken;
}

async function requestJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (inMemoryToken && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${inMemoryToken}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const data = (await response.json().catch(() => ({}))) as { error?: string } & T;
  if (!response.ok) {
    throw new Error(data.error || "Request failed. Please try again.");
  }
  return data;
}

export function fetchAuthConfig(): Promise<{ googleClientId: string | null }> {
  return requestJson<{ googleClientId: string | null }>("/api/auth/config", {
    method: "GET",
  });
}

export function loginMember(email: string, password: string): Promise<AuthResponse> {
  return requestJson<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function registerMember(
  name: string,
  email: string,
  password: string
): Promise<AuthResponse> {
  return requestJson<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
}

export function loginWithGoogle(credential: string): Promise<AuthResponse> {
  return requestJson<AuthResponse>("/api/auth/google", {
    method: "POST",
    body: JSON.stringify({ credential }),
  });
}

export function requestPasswordReset(email: string): Promise<{ message: string }> {
  return requestJson<{ message: string }>("/api/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export function fetchMemberProfile(): Promise<MemberProfileResponse> {
  return requestJson<MemberProfileResponse>("/api/auth/me", {
    method: "GET",
  });
}

export function createMembershipReservation(payload: {
  planName: string;
  fullName: string;
  email: string;
  phone?: string;
}): Promise<{ id: string; planName: string; email: string; message: string }> {
  return requestJson("/api/memberships", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function createTrainerBooking(payload: {
  trainerId: string;
  trainerName: string;
  requestType: string;
  fullName: string;
  email: string;
  preferredTime?: string;
  notes?: string;
}): Promise<{ id: string; trainerName: string; message: string }> {
  return requestJson("/api/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
