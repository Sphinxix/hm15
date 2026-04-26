export type NewsGenre = 'Politic' | 'Business' | 'Sport' | 'Other';

export type NewsPostCreateData = {
  header: string;
  text: string;
  genre: NewsGenre;
  isPrivate: boolean;
};

export type NewsPostUpdateData = Partial<{
  header: string;
  text: string;
  genre: NewsGenre;
  isPrivate: boolean;
}>;

export interface PaginationParams {
  page: number;
  size: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
}