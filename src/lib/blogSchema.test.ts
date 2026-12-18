import assert from "node:assert/strict";
import test from "node:test";

import { blogFaqs } from "./blogSchema";

const faqHtml = (heading: string) =>
  `<h2>Intro</h2><p>Text.</p><h2>${heading}</h2><h3>Is it worth it?</h3><p>Yes.</p><h3>How long?</h3><p>A week.</p><h2>Conclusion</h2><p>Done.</p>`;

test("blogFaqs reads an FAQ section whose heading starts with FAQ or Frequently asked questions", () => {
  assert.equal(blogFaqs(faqHtml("Frequently Asked Questions")).length, 2);
  assert.equal(blogFaqs(faqHtml("FAQs")).length, 2);
});

test("blogFaqs reads an FAQ section whose heading names FAQs later on", () => {
  assert.deepEqual(blogFaqs(faqHtml("Outdoor Kitchen FAQs")), [
    { question: "Is it worth it?", answer: "Yes." },
    { question: "How long?", answer: "A week." },
  ]);
});

test("blogFaqs returns nothing when there is no FAQ section", () => {
  assert.deepEqual(blogFaqs("<h2>Intro</h2><h3>A heading</h3><p>Text.</p>"), []);
});
