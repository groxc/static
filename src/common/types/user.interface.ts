// src/common/types/user.ts (Например, в общей папке или DTO)

export type TUserRole = 'ADMIN' | 'STUDENT' | 'TEACHER'; 
export type TAuthMethod = 'CREDENTIALS' | 'YANDEX'; 

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  password: string;
  yandexId: string | null;
  picture: string | null;
  role: TUserRole;
  method: TAuthMethod;
  createdAt: string; 
  updatedAt: string; 
}

export type UserClient = Omit<UserResponse, 'password'>;