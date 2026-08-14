export interface UserParams {
  id: string;
}

export interface UserBody {
  username: string;
  password: string;
  email: string;
}

export interface UpdateUserBody {
  username?: string;
  password?: string;
  email?: string;
}


