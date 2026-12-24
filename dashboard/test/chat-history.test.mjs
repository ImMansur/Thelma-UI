import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { loadChatHistory, saveChatHistory } from "../src/chat-history.ts";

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

test("saves and restores conversations", () => {
  assert.deepEqual(loadChatHistory(), []);
  const conversations = [{ id: "1", updatedAt: 123, messages: [{ id: 0, text: "A sample message" }] }];
  saveChatHistory(conversations);
  assert.deepEqual(loadChatHistory(), conversations);
});

test("rejects malformed or invalid history without overwriting it", () => {
  data.set("thelma.chat-history.v1", "{");
  assert.throws(loadChatHistory);
  assert.equal(data.get("thelma.chat-history.v1"), "{");
  data.set("thelma.chat-history.v1", JSON.stringify([{ id: "1", updatedAt: 123, messages: "invalid" }]));
  assert.throws(loadChatHistory);
});

test("surfaces browser storage failures", () => {
  window.localStorage.getItem = () => { throw new Error("blocked"); };
  window.localStorage.setItem = () => { throw new Error("blocked"); };
  assert.throws(loadChatHistory);
  assert.throws(() => saveChatHistory([]));
});
