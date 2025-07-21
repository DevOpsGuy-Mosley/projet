export const BENEFICIARE_TABLE_COLUNMS = [
  { field: "firstname", header: "nme", columnFilter: false },
  { field: "gender", header: "gndr", columnFilter: false },
  { field: "birthdate", header: "d_o_b", columnFilter: false },
  { field: "relationshipCode", header: "rltnshp", columnFilter: true },
  {
    field: "percentageOfDistribution",
    header: "benf_per",
    columnFilter: false,
  },
  { field: "email", header: "email", columnFilter: false },
  { field: "phone", header: "phn", columnFilter: false },
  { field: "edit", header: "edit_beneficiary", columnFilter: false },
  { field: "delete", header: "delete", columnFilter: false },
];

export const BENEFICIARE_TABLE_CLICKABLE_FIELDS = ["edit", "delete"];
export const BENEFICIARE_TABLE_SORT_FIELD = "firstname";
