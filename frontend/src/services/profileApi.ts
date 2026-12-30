export interface Project {
  name: string;
  description: string;
  technologies: string[];
  url: string;
}

export interface Achievement {
  title: string;
  description: string;
}

export interface StudentProfile {
  _id: string;
  fullName: string;
  email: string;
  college: string;
  branch: string;
  year: number;
  bio?: string;
  location?: string;
  github?: string;
  linkedin?: string;
  portfolio?: string;
  skills: string[];
  interests: string[];
  projects: Project[];
  achievements: Achievement[];
}

export type ProfileUpdates = Partial<Omit<StudentProfile, "_id" | "email">>;

export class ProfileApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ProfileApiError";
    this.status = status;
  }
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function requestProfile(
  path: string,
  method: "GET" | "PUT",
  updates?: ProfileUpdates
): Promise<StudentProfile> {
  const token = localStorage.getItem("token");
  if (!token) {
    throw new ProfileApiError("Please sign in to view your profile.", 401);
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/users${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(updates ? { "Content-Type": "application/json" } : {}),
      },
      ...(updates ? { body: JSON.stringify(updates) } : {}),
    });
  } catch {
    throw new ProfileApiError("Unable to reach the server. Please try again.", 0);
  }

  const parsedData: unknown = await response.json().catch(() => ({}));
  const data = parsedData && typeof parsedData === "object"
    ? parsedData as { message?: unknown; user?: StudentProfile }
    : {};
  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    throw new ProfileApiError(
      typeof data.message === "string" ? data.message : "Unable to load your profile.",
      response.status
    );
  }

  if (!data.user) {
    throw new ProfileApiError("The server returned an invalid profile response.", response.status);
  }

  return data.user as StudentProfile;
}

export function getMyProfile(): Promise<StudentProfile> {
  return requestProfile("/profile", "GET");
}

export function updateMyProfile(updates: ProfileUpdates): Promise<StudentProfile> {
  return requestProfile("/profile", "PUT", updates);
}
