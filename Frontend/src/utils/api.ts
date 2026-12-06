// The server address comes from .env (VITE_API_URL); localhost:5002 when it is not set
export const API_URL: string = import.meta.env.VITE_API_URL || "http://localhost:5002/api";

// The server's error message, or a default one when the body is not JSON
export async function getErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const data = await response.json();
    return data.error || fallback;
  } catch {
    return fallback;
  }
}
