import { Timestamp } from "react-native-reanimated/lib/typescript/commonTypes";
import { User } from "./UserType";
import { WardrobeCategoryType } from "../constants/Enums";

export type WardrobeDataType = {
  id: string;
  name: string | null;
  type: string;
  color: string;
  imageUrl: string;
  imageFileId: string;
  details: WardrobeItemDetails;
  isFavourite: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  user: User;
  outfits: any;
};

export type WardrobeItemDetails = {
  // [key: string]: string;
  label?: string;
  size?: string;
  brand?: string;
};

export type CategorizedWardrobe = {
  [category in WardrobeCategoryType]: WardrobeDataType[];
};
