// Standard Express TypeScript interfaces
export interface TodoQuery {
  userId?: string;
  _start?: string;
  _limit?: string;
  page?: string;
  pageSize?: string;
}

export interface TodoParams {
  id: string;
}

export interface TodoCreateBody {
  title: string;
  completed?: boolean;
  userId?: number;
}

export interface TodoUpdateBody {
  title?: string;
  completed?: boolean;
  userId?: number;
}

export interface ErrorResponse {
  error: string;
}