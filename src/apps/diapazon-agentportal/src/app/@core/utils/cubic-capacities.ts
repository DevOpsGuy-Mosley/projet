export function cubicCapacities(value: string) {
  const cubicCapacitieValue: { [key: string]: string } = {
    C50: "C50",
    C51_99: "cubicCapacity_C51_99",
    C100_175: "cubicCapacity_C100_175",
    C176_350: "cubicCapacity_C176_350",
    CPLUS350: "cubicCapacity_CPLUS350",
  };
  return cubicCapacitieValue[value];
}
