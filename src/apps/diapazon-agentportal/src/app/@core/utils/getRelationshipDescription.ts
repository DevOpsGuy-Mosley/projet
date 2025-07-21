export function getRelationshipDescription(code: string): string {
  const relationshipMap: { [key: string]: string } = {
    R001: "mother",
    R002: "father",
    R003: "sister",
    R004: "brother",
    R005: "aunt",
    R006: "uncle",
    R007: "f_cousin",
    R008: "cousin",
    R009: "g_mother",
    R010: "g_father",
    R011: "wife",
    R012: "husband",
    R013: "daughter",
    R014: "son",
    R015: "niece",
    R016: "nephew",
    R017: "g_daughter",
    R018: "g_son",
    default: "othr",
  };

  return relationshipMap[code] || relationshipMap.default;
}
