import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const server = await createServer({
  appType: "custom",
  logLevel: "silent",
  server: { middlewareMode: true },
});
after(() => server.close());

const { default: App } = await server.ssrLoadModule("/src/App.tsx");

function renderDashboard({ preview, mobile = false, hash = "" }) {
  const self = {};
  globalThis.window = {
    self,
    top: preview ? {} : self,
    name: preview ? "thelma-dashboard-preview" : "",
    location: { hash },
    matchMedia: () => ({ matches: mobile }),
    localStorage: { getItem: () => null },
  };
  try {
    return renderToStaticMarkup(createElement(App));
  } finally {
    delete globalThis.window;
  }
}

function button(markup, label) {
  const escapedLabel = label.replaceAll("'", "&#x27;");
  const tag = markup.match(/<button\b[^>]*>/g)?.find((item) => item.includes(`aria-label="${escapedLabel}"`));
  assert.ok(tag, `Missing ${label} button`);
  return tag;
}

test("landing preview disables menu, profile and settings but keeps navigation available", () => {
  for (const mobile of [false, true]) {
    const markup = renderDashboard({ preview: true, mobile });
    for (const label of ["Expand menu", "Alex Morgan's profile", "Settings"]) {
      assert.match(button(markup, label), /\sdisabled(?:=""|(?=[\s>]))/);
    }
    assert.doesNotMatch(button(markup, "Chat"), /\sdisabled(?:=""|(?=[\s>]))/);
    assert.match(markup, /class="sidebar is-closed"/);
    assert.doesNotMatch(markup, /aria-label="Close navigation"/);
  }
});

test("standalone dashboard keeps its controls enabled", () => {
  const markup = renderDashboard({ preview: false });
  for (const label of ["Collapse menu", "Alex Morgan's profile", "Settings"]) {
    assert.doesNotMatch(button(markup, label), /\sdisabled(?:=""|(?=[\s>]))/);
  }
});

test("each dashboard section renders in the landing preview", () => {
  const sections = [
    ["#today", "Good morning, Alex."],
    ["#chat", "Chat with THELMA."],
    ["#calendar", "Your family calendar."],
    ["#tasks", "Tasks &amp; handoffs."],
    ["#meals", "Meals &amp; shopping."],
    ["#lists", "Your lists."],
    ["#gifts", "Gifts &amp; occasions."],
    ["#circle", "Your circle."],
    ["#briefings", "Your briefings."],
  ];
  for (const [hash, heading] of sections) {
    assert.ok(renderDashboard({ preview: true, hash }).includes(heading), `Missing heading for ${hash}`);
  }
});
