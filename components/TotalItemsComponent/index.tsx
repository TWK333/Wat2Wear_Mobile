import { memo } from "react";
import { View, Text, StyleSheet } from "react-native";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";
import { TotalItemsType } from "../../constants/Enums";
import IconTotalItems from "../../assets/icons/IconTotalItems";

const TotalItemsComponent = ({
  type,
  totalItems,
}: {
  type: TotalItemsType;
  totalItems: number;
}) => {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor:
            type === TotalItemsType.WARDROBE
              ? Colors.transparency.darkBlue
              : Colors.transparency.lightBlue,
        },
      ]}>
      <View style={styles.totalItemsContainer}>
        <Text style={styles.totalItemsTitle}>
          {type === TotalItemsType.WARDROBE
            ? "Wardrobe"
            : type === TotalItemsType.OUTFITS
            ? "Outfits"
            : "Favourites"}
        </Text>
        <IconTotalItems type={type} />
      </View>
      <Text style={styles.totalItems}>{totalItems}</Text>
      <Text style={styles.itemsText}>
        {totalItems === 1 ? "item" : "items"}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 95,
    minWidth: 95,
    maxWidth: 150,
    borderRadius: 10,
    boxShadow: `4px 4px 4px ${Colors.transparency.darkBlue}`,
    paddingHorizontal: 9,
    paddingTop: 5,
  },
  totalItemsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalItemsTitle: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 12,
    color: Colors.dark,
  },
  totalItems: {
    marginTop: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 20,
    color: Colors.primary,
    paddingLeft: 3,
    lineHeight: 16,
  },
  itemsText: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 13,
    color: Colors.gray,
    paddingLeft: 3,
  },
});

export default memo(TotalItemsComponent);
