export type User = {
  id: number;
  name: string;
  email: string;
  imageUrl: string;
  imageFileId: string;
  details: UserDetails;
  refreshToken: string;
  userId: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export interface UserDetails {
  weight: number;
  height: number;
  age: number;
}

export type UserSettings = {
  id: string;
  userId: string;
  allowNotification: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};
