export const environment = {
  production: true,
  name: 'prod',
  settings: {
    apiUrl: 'http://localhost:9090/MONCABBACK',
    oauthUrl: 'http://localhost:9090/MONCABBACK',
    // apiUrl: 'http://192.168.1.205:8700/SELFRHBACK',
    // oauthUrl: 'http://192.168.1.205:8700/SELFRHBACK',
    oauth: {
      loginUrl: '/oauth/token',
      logoutUrl: '/oauth/token',
      // clientId: 'enovaClientId',
      // secret: 'enov@secret',
      clientId: 'moncabClientId',
      secret: 'monc@b@secret',
    },
  },
};
