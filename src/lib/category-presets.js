// Icons an admin can choose for a new category (keys of categoryIconMap).
export const CATEGORY_ICON_NAMES = [
  "Briefcase", "GraduationCap", "HeartPulse", "Sprout", "LineChart", "Scale", "Users", "Code2",
  "Brain", "Wallet", "Landmark", "Target", "Plane", "FileText", "Heart", "Dumbbell",
  "Home", "Mic", "Palette", "Megaphone", "BookOpen",
];

export function slugifyCategory(name) {
  return String(name || "")
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
