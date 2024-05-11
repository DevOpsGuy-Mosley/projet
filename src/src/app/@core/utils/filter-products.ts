export const filterProducts = (productName: string): boolean => {
  const productsName: string[] = [
    "AZ ASSUR ETUDES",
    "AZ ASSUR SOLIDAS",
    "AZ ASSUR PROTECTA",
    "AZ ASSUR RETRAITE",
    "AZ ASSUR APA",
    "AZ ASSUR AUTO",
    "AZ ASSUR VOYAGE",
  ];
  return productsName.includes(productName);
};
