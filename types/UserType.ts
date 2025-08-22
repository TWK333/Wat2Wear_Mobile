import { Timestamp } from "react-native-reanimated/lib/typescript/commonTypes";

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
