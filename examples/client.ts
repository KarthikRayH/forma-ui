import type { Preferences, Project } from "./api";
type State = { preferences: Preferences; projects: Project[] };
export async function request(
  url: string,
  data?: unknown,
  method = "PUT",
): Promise<State> {
  const r = await fetch(
    "/api/" + url,
    data
      ? {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      : undefined,
  );
  if (!r.ok) throw new Error("Could not save changes");
  return r.json();
}
