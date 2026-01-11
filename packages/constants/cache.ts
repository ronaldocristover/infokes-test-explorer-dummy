export const CACHE_TTL = {
  SHORT: 60,
  MEDIUM: 300,
  LONG: 3600,
  VERY_LONG: 86400,
} as const;

export const CACHE_KEYS = {
  FOLDER: (id: number) => `folder:${id}`,
  FOLDER_CHILDREN: (parentId: number) => `folder:${parentId}:children`,
  ALL_FOLDERS: 'folders:all',
} as const;
