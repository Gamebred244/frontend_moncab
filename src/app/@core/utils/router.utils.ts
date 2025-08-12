export const ROUTER_UTILS = {
  config: {
    base: {
      home: 'home',
      dashboard: 'dashboard',
    },
    auth: {
      root: '',
      signIn: 'sign-in',
      login: 'login',
      signUp: 'sign-up',
      forgotPassword: 'forgot-password',
      forgotPasswordEmailSent: 'forgot-password-email-sent',
      passwordReset: 'password-reset',
      passwordResetFailed: 'password-reset-failed',
      passwordResetSucceeded: 'password-reset-succeeded',
    },
    dashboard: {
      patient: 'patient',
      dossier_patient: 'dossier_patient',
      rdv: 'rdv',
      acteRdv: 'acteRdv',
      acte_dent: 'acte-dent',
      prescription: 'prescription',
      daignostic: 'daignostic',
      facture: 'facture',
      devis: 'devis',
      organisme : 'organisme',
      medicament : 'medicament'
    },
    settings: {
      root: 'settings',
      account: 'account',
      appearance: 'appearance',
      billing: 'billing',
      blockedUsers: 'blocked-users',
      notifications: 'notifications',
      security: 'security',
      securityLog: 'security-log',
      refDemoEntity: 'demo-entity',
    },
    user: {
      root: 'users',
      overview: 'overview',
      profile: ':username',
    },
    parametrage: {
      root: 'users',
      overview: 'overview',
      profile: ':username',
    },
    errorResponse: {
      notFound: '404',
    },
  },
};
