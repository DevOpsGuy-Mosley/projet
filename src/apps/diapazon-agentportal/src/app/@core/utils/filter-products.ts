export const filterProducts = (productKey: string): boolean => {
  const productsName: string[] = [
    "107_8__",
    "30_1__",
    "48_3_1_1",
    "56_2_5_",
    "na",
    "63_4__9",
  ];
  return productsName.includes(productKey);
};
