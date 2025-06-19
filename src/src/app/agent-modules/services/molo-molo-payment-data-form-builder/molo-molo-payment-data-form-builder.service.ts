import {
  MoloMoloQuoteData,
  SubscriptionData,
} from "&app/agent-modules/models/molo-molo.module";
import { BuypolicyDocuments } from "&app/agent-modules/models/subscriptionDS";

export class MoloMoloPaymentDataFormBuilderService {
  public constructor(
    public ProductCode: number,
    public quoteID: string,
    public buypolicyDocuments: BuypolicyDocuments,
    public saveQuoteReqObj: MoloMoloQuoteData,
    public inputMoloMoloSubscription: SubscriptionData,
  ) {}

  static get Builder() {
    return new MoloMoloPaymentDataFormBuilderBuilder();
  }
}

export class MoloMoloPaymentDataFormBuilderBuilder {
  private ProductCode: number;
  private quoteID: string;
  private buypolicyDocuments: BuypolicyDocuments;
  private saveQuoteReqObj: MoloMoloQuoteData;
  private inputMoloMoloSubscription: SubscriptionData;

  setProductCode(productCode: number): this {
    this.ProductCode = productCode;
    return this;
  }
  setquoteID(quoteID: string): this {
    this.quoteID = quoteID;
    return this;
  }
  setBuypolicyDocuments(buypolicyDocuments: BuypolicyDocuments): this {
    this.buypolicyDocuments = buypolicyDocuments;
    return this;
  }
  setSaveQuoteReqObj(saveQuoteReqObj: MoloMoloQuoteData): this {
    this.saveQuoteReqObj = saveQuoteReqObj;
    return this;
  }

  setinputMoloMoloSubscription(
    inputMoloMoloSubscription: SubscriptionData,
  ): this {
    this.inputMoloMoloSubscription = inputMoloMoloSubscription;
    return this;
  }

  public build(): MoloMoloPaymentDataFormBuilderService {
    return new MoloMoloPaymentDataFormBuilderService(
      this.ProductCode,
      this.quoteID,
      this.buypolicyDocuments,
      this.saveQuoteReqObj,
      this.inputMoloMoloSubscription,
    );
  }
}
