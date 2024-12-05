import { NewFormules } from "&app/agent-modules/models";

export function handleAutoQuoteCalculateFormulaValue(formules: NewFormules[]) {
  if (formules.length !== 0) {
    for (const item of this.underwriterMotor.offer.formules) {
      if (item.formula === "PACK MINI") {
        this.formulesMotorSimpleThirdParty = item;
        this.bSimpleThirdparty = true;
      }
      if (item.formula === "TIERS COMPLET") {
        this.formulesMotorThirdPartyFull = item;
        this.bThirdpartyFull = true;
      }
      if (item.formula === "DOMMAGES TOUS ACCIDENTS") {
        this.formulesMotorAllRisk = item;
        this.bAllrisk = true;
      }
    }
  }
}
