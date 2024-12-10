import {
  AnnexeQuotationMotor,
  BuilderData,
  NewAnnexeQuotationMotor,
  NewUnderwriterMotorObj,
  Offer,
  SaveQuoteAutoBuilder,
  SelectedAsstandEq,
  UnderwriterMotorObj,
} from "../models";

export class SaveQoutAuto {
  private periodicity: string;
  private effectiveDate: string;
  private formulaType: number;
  private productType: number;
  private customerEmail: string;
  private annexeQuotationMotor: AnnexeQuotationMotor;
  private selectedAsstandEq: SelectedAsstandEq;
  private underwriterMotorObj: NewUnderwriterMotorObj;
  private underwriterMotorUserSelectedObj: UnderwriterMotorObj;
  private offer: Offer;

  setPeriodicity(periodicity: string): void {
    this.periodicity = periodicity;
  }

  public setEffectiveDate(effectiveDate: string): void {
    this.effectiveDate = effectiveDate;
  }

  setFormulaType(formulaType: number): void {
    this.formulaType = formulaType;
  }
  setProductType(productType: number) {
    this.productType = productType;
  }
  setCustomerEmail(customerEmail: string) {
    this.customerEmail = customerEmail;
  }
  setAnnexeQuotationMotor(annexeQuotationMotor: AnnexeQuotationMotor) {
    this.annexeQuotationMotor = annexeQuotationMotor;
  }
  setSelectedAsstandEq(selectedAsstandEq: SelectedAsstandEq) {
    this.selectedAsstandEq = selectedAsstandEq;
  }
  setUnderwriterMotorObj(underwriterMotorObj: NewUnderwriterMotorObj) {
    this.underwriterMotorObj = underwriterMotorObj;
  }
  setUnderwriterMotorUserSelectedObj(
    underwriterMotorUserSelectedObj: UnderwriterMotorObj,
  ) {
    this.underwriterMotorUserSelectedObj = underwriterMotorUserSelectedObj;
  }

  setOffer(offer: Offer) {
    this.offer = offer;
  }

  public show(): void {
    console.log(
      "underwriterMotorUserSelectedObj",
      this.underwriterMotorUserSelectedObj,
    );
    console.log("offer", this.offer);

    console.log("underwriterMotorObj", this.underwriterMotorObj);
    console.log("selectedAsstandEq", this.selectedAsstandEq);

    console.log("annexeQuotationMotor", this.annexeQuotationMotor);
    console.log("customerEmail", this.customerEmail);
    console.log("productType", this.productType);
    console.log("formulaType", this.formulaType);
    console.log("effectiveDate", this.effectiveDate);
    console.log("periodicity", this.periodicity);
  }
}

export class SaveQouteBuilder implements SaveQuoteAutoBuilder {
  private saveQuoteAutoData: SaveQoutAuto;

  constructor() {
    this.saveQuoteAutoData = new SaveQoutAuto();
  }

  setPeriodicity(periodicity: string) {
    this.saveQuoteAutoData.setPeriodicity(periodicity);
    return this;
  }

  setEffectiveDate(effectiveDate: string): this {
    this.saveQuoteAutoData.setEffectiveDate(effectiveDate);
    return this;
  }

  setFormulaType(formulaType: number): this {
    this.saveQuoteAutoData.setFormulaType(formulaType);
    return this;
  }
  setProductType(productType: number): this {
    this.saveQuoteAutoData.setProductType(productType);
    return this;
  }

  setCustomerEmail(customerEmail: string): this {
    this.saveQuoteAutoData.setCustomerEmail(customerEmail);
    return this;
  }

  setAnnexeQuotationMotor(annexeQuotationMotor: NewAnnexeQuotationMotor): this {
    this.saveQuoteAutoData.setAnnexeQuotationMotor(annexeQuotationMotor);
    return this;
  }
  setSelectedAsstandEq(selectedAsstandEq: SelectedAsstandEq): this {
    this.saveQuoteAutoData.setSelectedAsstandEq(selectedAsstandEq);
    return this;
  }
  setUnderwriterMotorObj(underwriterMotorObj: NewUnderwriterMotorObj): this {
    this.saveQuoteAutoData.setUnderwriterMotorObj(underwriterMotorObj);
    return this;
  }
  setUnderwriterMotorUserSelectedObj(
    underwriterMotorUserSelectedObj: UnderwriterMotorObj,
  ): this {
    this.saveQuoteAutoData.setUnderwriterMotorUserSelectedObj(
      underwriterMotorUserSelectedObj,
    );
    return this;
  }
  setOffer(offer: Offer): this {
    this.saveQuoteAutoData.setOffer(offer);
    return this;
  }

  public getResult(): SaveQoutAuto {
    return this.saveQuoteAutoData;
  }
}

export function builderSaveQuoteData(builderData: BuilderData): SaveQoutAuto {
  return new SaveQouteBuilder()
    .setCustomerEmail(builderData.email)
    .setEffectiveDate(builderData.effectiveDate)
    .setProductType(0)
    .setFormulaType(builderData.positionId ?? 0)
    .setAnnexeQuotationMotor(builderData.annexeQuotationMotor)
    .setPeriodicity(builderData.periodicity ?? "")
    .setSelectedAsstandEq(builderData.selectedAsstandEq)
    .setUnderwriterMotorObj(builderData.underwriterMotorObj)
    .setUnderwriterMotorUserSelectedObj(builderData.underwriterMotorObj)
    .setOffer(builderData.offer)
    .getResult();
}
