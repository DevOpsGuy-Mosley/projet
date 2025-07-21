import {
  SUBSCRIPTION_PRODUCT_TYPE,
  ProductCode,
} from "&app/agent-modules/models";

export function getSubscriptionProductType(productCode: number) {
  const productTypeMap: { [key: number]: SUBSCRIPTION_PRODUCT_TYPE } = {
    [ProductCode.AZ_ASSUR_ETUDES]: SUBSCRIPTION_PRODUCT_TYPE.Life,
    [ProductCode.AZ_ASSUR_SOLIDAS]: SUBSCRIPTION_PRODUCT_TYPE.Life,
    [ProductCode.AZ_ASSUR_RETRAITE]: SUBSCRIPTION_PRODUCT_TYPE.Life,
    [ProductCode.AZ_ASSURE_PROTECT]: SUBSCRIPTION_PRODUCT_TYPE.Life,
    [ProductCode.AZ_ASSUR_APA]: SUBSCRIPTION_PRODUCT_TYPE.APA,
    [ProductCode.AZ_ASSUR_MOTOR]: SUBSCRIPTION_PRODUCT_TYPE.MotorCycle,
    [ProductCode.AZ_ASSUR_AUTO]: SUBSCRIPTION_PRODUCT_TYPE.Motor,
  };

  return productTypeMap[productCode];
}
