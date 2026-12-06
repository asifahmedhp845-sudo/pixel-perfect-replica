export const contact = {
  email: "hello@apexmotors.example",
  phone: "+1 (000) 000-0000",
  location: "Global / Online showroom",
  demonstration: true,
};
export const socialProfiles: {
  name: "Instagram" | "Facebook" | "YouTube" | "TikTok";
  url: string | null;
}[] = [
  { name: "Instagram", url: null },
  { name: "Facebook", url: null },
  { name: "YouTube", url: null },
  { name: "TikTok", url: null },
];
export function workingSocialUrl(value: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}
