export const API_CONFIG = {
  DEFAULT_URL: 'http://localhost:3000',
  VERSION: 'v1',
  TIMEOUT: 10000,
} as const;

export const API_ENDPOINTS = {
  FOLDERS: '/folders',
  FOLDER_BY_ID: (id: number) => `/folders/${id}`,
  SEARCH: '/folders/search',
} as const;
