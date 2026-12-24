import { useState, type FormEvent } from "react";
import { Pencil, Plus, PawPrint, Trash2, UsersRound, X } from "lucide-react";
import { loadCircleMembers, memberCategory, saveCircleMembers, type CircleCategory, type CircleMember } from "./circle-members";
import "./circle.css";

const roles: Record<CircleCategory, string[]> = {
  people: ["You", "Partner", "Child", "Parent", "Family", "Friend"],
  pets: ["Dog", "Cat"],
  caregivers: ["Caregiver"],
};
const categories: { id: CircleCategory | "all"; label: string }[] = [
  { id: "all", label: "All" }, { id: "people", label: "People" }, { id: "pets", label: "Pets" },
  { id: "caregivers", label: "Caregivers" },
];
const samplePhotos: Record<string, string> = {
  "sample-alex": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80",
  "sample-sam": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
  "sample-ella": "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=120&h=120&q=80",
  "sample-mom": "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=120&h=120&q=80",
  "sample-jamie": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&h=120&q=80",
};
const personPhotos = Object.values(samplePhotos);
function placeholderPhoto(member: CircleMember) {
  if (memberCategory(member) === "pets") {
    const photo = member.role.toLowerCase() === "cat" ? "photo-1514888286974-6c03e2ca1dba" : "photo-1552053831-71594a27632d";
    return `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=120&h=120&q=80`;
  }
  const index = Array.from(member.id).reduce((sum, character) => sum + character.charCodeAt(0), 0) % personPhotos.length;
  return samplePhotos[member.id] ?? personPhotos[index];
}

export function CirclePage() {
  const [circle, setCircle] = useState(() => {
    try {
      return { members: loadCircleMembers(), error: "", readOnly: false };
    } catch {
      console.error("Could not load circle members from this browser.");
      return { members: [] as CircleMember[], error: "Couldn’t load your circle. Changes won’t be saved; existing browser data hasn’t been changed.", readOnly: true };
    }
  });
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<CircleCategory | "all">("all");
  const [category, setCategory] = useState<CircleCategory>("people");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [customRole, setCustomRole] = useState("");
  const [formError, setFormError] = useState("");
  const [announcement, setAnnouncement] = useState("");

  function updateMembers(members: CircleMember[]) {
    if (circle.readOnly) {
      setCircle({ ...circle, members });
      return;
    }
    try {
      saveCircleMembers(members);
      setCircle({ members, error: "", readOnly: false });
    } catch {
      console.error("Could not save circle members to this browser.");
      setCircle({ members, error: "Couldn’t save your circle. Changes are only in memory and may not be reflected after refresh.", readOnly: false });
    }
  }

  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
    setName("");
    setRole("");
    setCustomRole("");
    setFormError("");
  }

  function editMember(member: CircleMember) {
    setEditingId(member.id);
    setName(member.name);
    const memberGroup = memberCategory(member);
    setCategory(memberGroup);
    const knownRole = roles[memberGroup].some((item) => item === member.role);
    setRole(knownRole ? member.role : "Other");
    setCustomRole(knownRole ? "" : member.role);
    setFormError("");
    setFormOpen(true);
  }

  function submitMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const selectedRole = role === "Other" ? customRole.trim() : role;
    if (!trimmedName || !selectedRole) {
      setFormError("Please enter a name and choose a role.");
      return;
    }
    if (editingId !== null) {
      updateMembers(circle.members.map((member) => member.id === editingId ? { ...member, name: trimmedName, role: selectedRole, category } : member));
      setAnnouncement(`${trimmedName} updated.`);
    } else {
      let candidate = Date.now();
      while (circle.members.some((member) => member.id === String(candidate))) candidate += 1;
      updateMembers([...circle.members, { id: String(candidate), name: trimmedName, role: selectedRole, category }]);
      setAnnouncement(`${trimmedName} added to your circle.`);
    }
    if (activeCategory !== "all" && activeCategory !== category) setActiveCategory(category);
    closeForm();
  }

  function removeMember(member: CircleMember) {
    if (!window.confirm(`Remove ${member.name} from your circle?`)) return;
    updateMembers(circle.members.filter((item) => item.id !== member.id));
    if (editingId === member.id) closeForm();
    setAnnouncement(`${member.name} removed from your circle.`);
  }

  return (
    <>
      <div className="section-hero circle-hero">
        <div><p className="eyebrow">YOUR PEOPLE, ALL TOGETHER</p><h2>Life is better shared.</h2><p>A place for the people and pets who make your circle yours.</p></div>
        <UsersRound aria-hidden="true" />
      </div>
        <section className="section-panel circle-panel" aria-labelledby="circle-members-title">
          <div className="circle-panel-header">
            <div><h2 id="circle-members-title">Your circle</h2><p>{circle.members.length} {circle.members.length === 1 ? "member" : "members"}</p></div>
            <button type="button" className="circle-add" aria-expanded={formOpen && editingId === null} aria-controls={formOpen ? "circle-form" : undefined} onClick={() => { if (formOpen && editingId === null) closeForm(); else { closeForm(); setCategory(activeCategory === "all" ? "people" : activeCategory); setFormOpen(true); } }}><Plus /> Add member</button>
          </div>

          {circle.error && <p className="circle-error" role="alert">{circle.error}</p>}
          <p className="sr-only" role="status" aria-live="polite">{announcement}</p>

          <nav className="circle-categories" aria-label="Circle categories">
            {categories.map((item) => <button key={item.id} type="button" className={activeCategory === item.id ? "is-active" : ""} aria-pressed={activeCategory === item.id} onClick={() => { setActiveCategory(item.id); closeForm(); }}>{item.label}</button>)}
          </nav>

          {formOpen && (
            <form className="circle-form" id="circle-form" onSubmit={submitMember} noValidate>
              <div className="circle-form-heading"><strong>{editingId === null ? "Add to your circle" : "Edit member"}</strong><button type="button" className="circle-icon-button" aria-label="Close member form" onClick={closeForm}><X /></button></div>
              <div className="circle-form-fields">
                <label>Name<input autoFocus type="text" maxLength={60} placeholder="e.g. Sam or Buddy" value={name} onChange={(event) => setName(event.target.value)} /></label>
                <label>Category<select value={category} onChange={(event) => { const value = event.target.value; if (value === "people" || value === "pets" || value === "caregivers") { setCategory(value); setRole(""); setCustomRole(""); } }}><option value="people">People</option><option value="pets">Pets</option><option value="caregivers">Caregivers</option></select></label>
                <label>Role<select value={role} onChange={(event) => setRole(event.target.value)}><option value="">Choose a role</option>{roles[category].map((item) => <option key={item} value={item}>{item}</option>)}<option value="Other">Other</option></select></label>
                {role === "Other" && <label>Custom role<input type="text" maxLength={40} placeholder="e.g. Grandparent" value={customRole} onChange={(event) => setCustomRole(event.target.value)} /></label>}
              </div>
              {formError && <p className="circle-form-error" role="alert">{formError}</p>}
              <div className="circle-form-actions"><button type="button" className="circle-cancel" onClick={closeForm}>Cancel</button><button type="submit" className="circle-save">{editingId === null ? "Add member" : "Save changes"}</button></div>
            </form>
          )}

          <div className="circle-list">
            {circle.members.filter((member) => activeCategory === "all" || memberCategory(member) === activeCategory).length === 0 && <p className="circle-empty">Nothing here yet. Add a member to get started.</p>}
            {circle.members.filter((member) => activeCategory === "all" || memberCategory(member) === activeCategory).map((member) => (
              <div className="circle-list-row" key={member.id}>
                <span className={`circle-person-avatar${memberCategory(member) === "pets" ? " pet" : ""}`} aria-hidden="true">{memberCategory(member) === "pets" ? <PawPrint /> : member.name.charAt(0).toUpperCase()}<img key={placeholderPhoto(member)} src={placeholderPhoto(member)} alt="" onError={(event) => { event.currentTarget.hidden = true; }} /></span>
                <div className="circle-person-copy"><strong>{member.name}</strong><span>{member.role}</span></div>
                <button type="button" className="circle-icon-button" aria-label={`Edit ${member.name}`} title="Edit member" onClick={() => editMember(member)}><Pencil /></button>
                <button type="button" className="circle-icon-button remove" aria-label={`Remove ${member.name}`} title="Remove member" onClick={() => removeMember(member)}><Trash2 /></button>
              </div>
            ))}
          </div>
          {activeCategory === "all" && (
            <section className="circle-household" aria-labelledby="circle-household-title">
              <h3 id="circle-household-title">Household details</h3>
              <div>{(["people", "pets", "caregivers"] as const).map((group) => <div key={group}><strong>{circle.members.filter((member) => memberCategory(member) === group).length}</strong><span>{categories.find((item) => item.id === group)?.label}</span></div>)}</div>
            </section>
          )}
        </section>
          <p className="circle-privacy">Photos are placeholders. Changes stay in this browser, including after logout. Roles are labels only and don’t grant account access.</p>
    </>
  );
}
