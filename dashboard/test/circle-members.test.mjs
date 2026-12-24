import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { loadCircleMembers, memberCategory, saveCircleMembers } from "../src/circle-members.ts";

let data;
beforeEach(() => {
  data = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => data.get(key) ?? null,
      setItem: (key, value) => data.set(key, value),
    },
  };
});

test("saves members, pets, and custom roles across loads", () => {
  assert.ok(loadCircleMembers().length > 0);
  const members = [
    { id: "1", name: "Sam", role: "Partner" },
    { id: "2", name: "Buddy", role: "Dog" },
    { id: "3", name: "Jo", role: "Grandparent" },
  ];
  saveCircleMembers(members);
  assert.deepEqual(loadCircleMembers(), members);
  saveCircleMembers([]);
  assert.deepEqual(loadCircleMembers(), []);
});

test("rejects malformed or duplicate members without overwriting them", () => {
  data.set("thelma.circle-members.v1", "{");
  assert.throws(loadCircleMembers);
  assert.equal(data.get("thelma.circle-members.v1"), "{");
  data.set("thelma.circle-members.v1", JSON.stringify([
    { id: "1", name: "Sam", role: "Partner" },
    { id: "1", name: "Buddy", role: "Dog" },
  ]));
  assert.throws(loadCircleMembers);
});

test("surfaces browser storage failures", () => {
  window.localStorage.getItem = () => { throw new Error("blocked"); };
  window.localStorage.setItem = () => { throw new Error("blocked"); };
  assert.throws(loadCircleMembers);
  assert.throws(() => saveCircleMembers([]));
});

test("categorizes existing members and preserves explicitly chosen categories", () => {
  assert.equal(memberCategory({ id: "1", name: "Buddy", role: "Dog" }), "pets");
  assert.equal(memberCategory({ id: "2", name: "Nora", role: "Caregiver" }), "caregivers");
  assert.equal(memberCategory({ id: "3", name: "Jo", role: "Grandparent" }), "people");
  const members = [{ id: "4", name: "Sunny", role: "Bird", category: "pets" }];
  saveCircleMembers(members);
  assert.equal(memberCategory(loadCircleMembers()[0]), "pets");
  assert.deepEqual(loadCircleMembers(), members);
});

test("rejects invalid saved categories without overwriting them", () => {
  const saved = JSON.stringify([{ id: "1", name: "Sam", role: "Partner", category: "unknown" }]);
  data.set("thelma.circle-members.v1", saved);
  assert.throws(loadCircleMembers);
  assert.equal(data.get("thelma.circle-members.v1"), saved);
});
