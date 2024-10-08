import { UserService } from "&app/@core/services/user-service";

export const fakeUserService: Pick<UserService, "getUserInfos"> = {
  getUserInfos() {
    return {
      codedp: "DP-7693",
      nameagent: "OUATTARA A.",
      nameid: "aouattara@box.africa",
      numeroPaiement: "0758632051",
      reseauPaiement: "ORANGE",
      typeAgent: "AGENT MANDATAIRE",
    };
  },
};
