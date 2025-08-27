import { WardrobeCategoryType } from "../constants/Enums";
import { User } from "./UserType";
import { WardrobeDataType } from "./WardrobeType";

export type OutfitType = {
  id: string;
  userId: string;
  imageUrl: string;
  imageFileId: string;
  isFavourite: boolean;
  clothingItems: WardrobeDataType[];
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type MixAndMatchType = {
  [category in WardrobeCategoryType]: WardrobeDataType;
};

export type CategorySelectionType = {
  [category in WardrobeCategoryType]: boolean;
};

export type OutfitScheduleType = {
  id: string;
  scheduleDate: string;
  user: User;
  outfit: OutfitType;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};
