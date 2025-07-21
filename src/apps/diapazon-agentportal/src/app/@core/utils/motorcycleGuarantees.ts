import { Garantie2roues, MotorTotalValuse } from "&app/agent-modules/models";

export function motorcycleGranties(garantie2roues: Garantie2roues[]) {
  const tempTotalValuseformules: MotorTotalValuse = {
    totalPayPremium: 0,
    totalPublicLiabality: 0,
    totalPublicLiabalityobligatoire: false,
    totalDefence: 0,
    totalDefenceobligatoire: false,
    totalFire: 0,
    totalFireobligatoire: false,
    totalTheft: 0,
    totalTheftobligatoire: false,
    totalBrokenGlass: 0,
    totalBrokenGlassobligatoire: false,
    totalDamageAccident: 0,
    totalDamageAccidentobligatoire: false,
    totalAnticipatedAppeal: 0,
    totalAnticipatedAppealobligatoire: false,
    totalAFP: 0,
    totalAFPobligatoire: false,
    totalSDAces: 0,
    totalSDAcesobligatoire: false,
    totalPublicLiabalityVisible: false,
    totalDefenceVisible: false,
    totalFireVisible: false,
    totalTheftVisible: false,
    totalBrokenGlassVisible: false,
    totalDamageAccidentVisible: false,
    totalAnticipatedAppealVisible: false,
    totalAFPVisible: false,
    totalSDAcesVisible: false,
    totalPublicLiabalityChecked: false,
    totalDefenceChecked: false,
    totalFireChecked: false,
    totalTheftChecked: false,
    totalBrokenGlassChecked: false,
    totalDamageAccidentChecked: false,
    totalAnticipatedAppealChecked: false,
    totalAFPChecked: false,
    totalSDAcesChecked: false,
  };

  if (garantie2roues.length !== 0) {
    for (const objInfo of garantie2roues) {
      if (objInfo.refs === "G-001") {
        //"RESPONSABILITÉ CIVILE"
        tempTotalValuseformules.totalPublicLiabalityVisible = true;
        tempTotalValuseformules.totalPublicLiabality = objInfo.amount;

        tempTotalValuseformules.totalPublicLiabalityobligatoire = true;

        tempTotalValuseformules.totalPublicLiabalityChecked =
          tempTotalValuseformules.totalPublicLiabalityobligatoire;
      } else if (objInfo.refs === "G-002") {
        //"DÉFENSE ET RECOURS"
        tempTotalValuseformules.totalDefenceVisible = true;
        tempTotalValuseformules.totalDefence = objInfo.amount;

        tempTotalValuseformules.totalDefenceobligatoire = true;

        tempTotalValuseformules.totalDefenceChecked =
          tempTotalValuseformules.totalDefenceobligatoire;
      } else if (objInfo.refs === "G-003") {
        tempTotalValuseformules.totalAnticipatedAppealVisible = true;
        tempTotalValuseformules.totalAnticipatedAppeal = objInfo.amount;

        tempTotalValuseformules.totalAnticipatedAppealobligatoire = true;

        tempTotalValuseformules.totalAnticipatedAppealChecked =
          tempTotalValuseformules.totalAnticipatedAppealobligatoire;
      } else if (objInfo.refs === "G-007") {
        // "VOL(VOL + VOL À MAIN ARMÉE)"
        tempTotalValuseformules.totalTheftVisible = true;
        tempTotalValuseformules.totalTheft = objInfo.amount;

        tempTotalValuseformules.totalTheftobligatoire = true;

        tempTotalValuseformules.totalTheftChecked =
          tempTotalValuseformules.totalTheftobligatoire;
      } else if (objInfo.refs === "G-008") {
        //"INCENDIE"
        tempTotalValuseformules.totalFireVisible = true;
        tempTotalValuseformules.totalFire = objInfo.amount;

        tempTotalValuseformules.totalFireobligatoire = true;

        tempTotalValuseformules.totalFireChecked =
          tempTotalValuseformules.totalFireobligatoire;
      } else if (objInfo.refs === "G-005") {
        // "BRIS DE GLACES"
        tempTotalValuseformules.totalBrokenGlassVisible = true;
        tempTotalValuseformules.totalBrokenGlass = objInfo.amount;

        tempTotalValuseformules.totalBrokenGlassobligatoire = true;

        tempTotalValuseformules.totalBrokenGlassChecked =
          tempTotalValuseformules.totalBrokenGlassobligatoire;
      } else if (objInfo.refs === "G-009") {
        // "DOMMAGES TOUS ACCIDENTS"
        tempTotalValuseformules.totalDamageAccidentVisible = true;
        tempTotalValuseformules.totalDamageAccident = objInfo.amount;

        tempTotalValuseformules.totalDamageAccidentobligatoire = true;

        tempTotalValuseformules.totalDamageAccidentChecked =
          tempTotalValuseformules.totalDamageAccidentobligatoire;
      } else if (objInfo.refs === "G-004") {
        // "AFP JUMELÉE"
        tempTotalValuseformules.totalAFPVisible = true;
        tempTotalValuseformules.totalAFP = objInfo.amount;

        tempTotalValuseformules.totalAFPobligatoire = true;

        tempTotalValuseformules.totalAFPChecked =
          tempTotalValuseformules.totalAFPobligatoire;
      } else if (objInfo.refs === "G-006") {
        // "VOL ACCESSOIRES SD"
        tempTotalValuseformules.totalSDAcesVisible = true;
        tempTotalValuseformules.totalSDAces = objInfo.amount;

        tempTotalValuseformules.totalSDAcesobligatoire = true;
        tempTotalValuseformules.totalSDAcesChecked =
          tempTotalValuseformules.totalSDAcesobligatoire;
      }
    }
  }
  return tempTotalValuseformules;
}
