export const ADMIN_SECTION_GROUPS = [
  {
    label: "Utama",
    sections: [{ id: "ringkasan", label: "Ringkasan", icon: "◧" }]
  },
  {
    label: "Katalog",
    sections: [
      { id: "produk", label: "Semua Produk", icon: "▦" },
      { id: "produk-editor", label: "Tambah / Edit Produk", icon: "✚" }
    ]
  },
  {
    label: "Konten",
    sections: [{ id: "blog", label: "Blog", icon: "✎" }]
  },
  {
    label: "Pesanan",
    sections: [{ id: "unduhan", label: "Link Unduhan", icon: "⇩" }]
  },
  {
    label: "Pengaturan",
    sections: [
      { id: "homepage", label: "Hero Homepage", icon: "⌂" },
      { id: "profil", label: "Profil & Footer", icon: "☰" },
      { id: "akun", label: "Fitur Akun Saya", icon: "◉" }
    ]
  }
];

export const ADMIN_SECTIONS = ADMIN_SECTION_GROUPS.flatMap((group) => group.sections);
export const DEFAULT_ADMIN_SECTION = ADMIN_SECTIONS[0].id;

const sectionIds = new Set(ADMIN_SECTIONS.map((section) => section.id));

export function resolveAdminSection(hash) {
  const id = String(hash || "").trim().replace(/^#/, "").toLowerCase();
  return sectionIds.has(id) ? id : DEFAULT_ADMIN_SECTION;
}

export function adminSectionHash(id) {
  return `#${resolveAdminSection(id)}`;
}

export function getAdminSection(id) {
  return ADMIN_SECTIONS.find((section) => section.id === resolveAdminSection(id));
}
