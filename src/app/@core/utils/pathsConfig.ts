export const AUTHS= "Auth"

const ROOTS_AUTH = '/Auth';
const ROOTS_DASHBOARD = 'Dashboard';
const ROOTS_ADMIN = 'Admin';
const ROOTS_AGENT_CORNER = 'AgentCorner'

export function dynamicPath(root: string) {
  const lang = localStorage.getItem("lang") || "fr";
  const currentRoot = lang.toString() === "fr"?'Tableau-de-bord':'Dashboard';
    return currentRoot;
  }

  export function path(root: string, resLint: string) {
      return `${root}${resLint}`;
    }
  
  export const PATH_AUTH = {
    root: ROOTS_AUTH,
    login: path(ROOTS_AUTH, '/Login'),
    activateAccount: path(ROOTS_AUTH, '/ActivateAccount'),
  };

  export const PATH_ANGENT_MODUELES = {
    dashboard:ROOTS_DASHBOARD,
    admin:ROOTS_ADMIN
  };

  export const PATH_ANGENT_CORNER = {
    connectionRequest:path(ROOTS_AGENT_CORNER, '/ConnectionRequest'),
    paymentCollection:path(ROOTS_AGENT_CORNER, '/PaymentCollection'),
    manageNotifications:path(ROOTS_AGENT_CORNER, '/ManageNotifications'),
    customerMeetings:path(ROOTS_AGENT_CORNER, '/CustomerMeetings'),
  };



  
  