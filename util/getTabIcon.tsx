import IconFavourites from "../assets/icons/IconFavourites";
import IconHome from "../assets/icons/IconHome";
import IconOutfitPlanner from "../assets/icons/IconOutfitPlanner";
import IconProfiles from "../assets/icons/IconProfiles";
import IconWardrobe from "../assets/icons/IconWardrobe";

export function getTabIcon(routeName: string, focused: boolean, color: string) {
  switch (routeName) {
    case "index":
      return <IconHome focused={focused} color={color} />;
    case "WardrobeScreen":
      return <IconWardrobe focused={focused} color={color} />;
    case "OutfitPlannerScreen":
      return <IconOutfitPlanner focused={focused} color={color} />;
    case "FavouritesScreen":
      return <IconFavourites focused={focused} color={color} />;
    case "ProfilesScreen":
      return <IconProfiles focused={focused} color={color} />;
    default:
      return null;
  }
}
