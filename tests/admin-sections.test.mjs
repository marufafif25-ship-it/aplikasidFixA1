import test from "node:test";
import assert from "node:assert/strict";
import { ADMIN_SECTIONS, ADMIN_SECTION_GROUPS, DEFAULT_ADMIN_SECTION, adminSectionHash, getAdminSection, resolveAdminSection } from "../lib/admin-sections.mjs";

test("admin sidebar memuat semua bagian dashboard dengan ID unik", () => {
  const ids = ADMIN_SECTIONS.map((section) => section.id);
  assert.deepEqual(ids, ["ringkasan", "produk", "produk-editor", "blog", "unduhan", "homepage", "profil", "akun"]);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ADMIN_SECTION_GROUPS.every((group) => group.label && group.sections.length > 0));
  assert.ok(ADMIN_SECTIONS.every((section) => section.label && section.icon));
});

test("hash URL dipetakan ke bagian admin yang valid", () => {
  assert.equal(resolveAdminSection("#blog"), "blog");
  assert.equal(resolveAdminSection("produk-editor"), "produk-editor");
  assert.equal(resolveAdminSection(" #UNDUHAN "), "unduhan");
});

test("hash kosong atau tidak dikenal kembali ke ringkasan", () => {
  assert.equal(DEFAULT_ADMIN_SECTION, "ringkasan");
  assert.equal(resolveAdminSection(""), "ringkasan");
  assert.equal(resolveAdminSection(undefined), "ringkasan");
  assert.equal(resolveAdminSection("#tidak-ada"), "ringkasan");
});

test("hash dan data bagian dibuat dari ID yang dinormalisasi", () => {
  assert.equal(adminSectionHash("profil"), "#profil");
  assert.equal(adminSectionHash("salah"), "#ringkasan");
  assert.equal(getAdminSection("#akun").label, "Fitur Akun Saya");
  assert.equal(getAdminSection("x").id, "ringkasan");
});
