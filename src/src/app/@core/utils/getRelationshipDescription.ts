export function getRelationshipDescription(code: string): string {
  const relationshipMap: { [key: string]: string } = {
    R001: "Mére",
    R002: "Pére",
    R003: "Sœur",
    R004: "Frère",
    R005: "Tante",
    R006: "Oncle",
    R007: "Cousine",
    R008: "Cousin",
    R009: "Grand Mére",
    R010: "Grand Pére",
    R011: "Epouse",
    R012: "Epoux",
    R013: "Fille",
    R014: "Fils",
    R015: "Niéce",
    R016: "Neveu",
    R017: "Petite Fille",
    R018: "Petit Fils",
    default: "Autre",
  };

  return relationshipMap[code] || relationshipMap.default;
}
