
export interface NewsPost {
  id: number;
  title: string;
  text: string;
  createDate: string;
}

export type NewsPostCreateData = Omit<NewsPost, 'id' | 'createDate'> & {
  createDate?: string;
};

export type NewsPostUpdateData = Partial<Omit<NewsPost, 'id'>>;