import { MobileTypePayment } from "&app/agent-modules/models";

export class PaymentMethode {
  phoneNumber: string;
  paymentType: string;
  isValidPhoneNumber: boolean;
  isOrange: boolean;
  isMtn: boolean;
  isWave: boolean;
  isMoov: boolean;

  constructor(phoneNumber: string, paymentType: string) {
    this.phoneNumber = phoneNumber;
    this.paymentType = paymentType;
  }
  methodeSelected() {
    const firstTwoTelephone = this.phoneNumber.substring(0, 2);

    switch (this.paymentType) {
      case MobileTypePayment.Moov:
        this.isMoov = true;
        this.isValidPhoneNumber = firstTwoTelephone === "01";
        break;
      case MobileTypePayment.ORANGE:
        this.isOrange = true;
        this.isValidPhoneNumber = firstTwoTelephone === "07";
        break;
      case MobileTypePayment.MTN:
        this.isMtn = true;
        this.isValidPhoneNumber = firstTwoTelephone === "05";
        break;
      case MobileTypePayment.WAVE:
        this.isWave = true;
        break;
    }

    return {
      isValidPhoneNumber: this.isValidPhoneNumber,
      isOrange: this.isOrange,
      isMoov: this.isMoov,
      isMtn: this.isMtn,
      isWave: this.isWave,
    };
  }
}
