import { Gender } from "&app/agent-modules/models";

export function getGender(gender: number) {
  const genderMap: { [key: number]: string } = {
    [Gender.Male]: "Masculin",
    [Gender.Female]: "Féminin",
    [Gender.Default]: "Defaut",
  };

  return genderMap[gender];
}
