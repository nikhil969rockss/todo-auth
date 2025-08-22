/* eslint-disable @typescript-eslint/no-explicit-any */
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

export type LoginState = {
  message?: string;
  success?: boolean;
  data?: any;
  errors?: any;
};
