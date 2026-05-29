interface ApiConfig {
  getToken: () => string | null;
  setToken: (token: string) => void;
  onUnauthorized: () => void;
}

export const apiConfig: ApiConfig = {
  getToken: () => null,
  setToken: () => {},
  onUnauthorized: () => {},
};

export function configureApi(config: ApiConfig) {
  Object.assign(apiConfig, config);
}
