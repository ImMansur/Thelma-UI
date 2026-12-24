export type CircleCategory = "people" | "pets" | "caregivers";

export type CircleMember = {
  id: string;
  name: string;
  role: string;
  category?: CircleCategory;
};

export function memberCategory(member: CircleMember): CircleCategory {
  if (member.category) return member.category;
  const role = member.role.trim().toLowerCase();
  if (role === "dog" || role === "cat") return "pets";
  if (role === "caregiver") return "caregivers";
  return "people";
}

const storageKey = "thelma.circle-members.v1";
const sampleMembers: CircleMember[] = [
  { id: "sample-alex", name: "Alex Morgan", role: "You" },
  { id: "sample-sam", name: "Sam Morgan", role: "Partner" },
  { id: "sample-ella", name: "Ella Morgan", role: "Child" },
  { id: "sample-mom", name: "Mom", role: "Parent" },
  { id: "sample-jamie", name: "Jamie", role: "Friend" },
];

function isMember(value: unknown): value is CircleMember {
  if (typeof value !== "object" || value === null) return false;
  return "id" in value && typeof value.id === "string" && value.id.length > 0 &&
    "name" in value && typeof value.name === "string" && value.name.trim().length > 0 &&
    "role" in value && typeof value.role === "string" && value.role.trim().length > 0 &&
    (!("category" in value) || value.category === "people" || value.category === "pets" || value.category === "caregivers");
}

export function loadCircleMembers(): CircleMember[] {
  const saved = window.localStorage.getItem(storageKey);
  if (saved === null) return sampleMembers.map((member) => ({ ...member }));
  const parsed: unknown = JSON.parse(saved);
  if (!Array.isArray(parsed) || !parsed.every(isMember) || new Set(parsed.map((member) => member.id)).size !== parsed.length) {
    throw new Error("Invalid circle members");
  }
  return parsed;
}

export function saveCircleMembers(members: CircleMember[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(members));
}
