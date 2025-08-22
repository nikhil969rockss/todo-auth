export type Todo = {
  _id: string;
  title: string;
  isCompleted: boolean;
};

export type RegisterState = {
  message?: string;
  success?: boolean;
  data?: any;
  errors?: any;
};

