import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { navigation } from "../../util/navigation";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";
import { OutfitType } from "../../types/OutfitType";
import EmptyComponents from "../EmptyComponents";
import { EmptyComponentType } from "../../constants/Enums";

interface OutfitComponentsProps {
  outfitsData: OutfitType[];
}

const OutfitComponents = ({ outfitsData }: OutfitComponentsProps) => {
  return (
    <View>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Outfits</Text>
      </View>

      {outfitsData.length === 0 ? (
        <EmptyComponents type={EmptyComponentType.OUTFIT} />
      ) : (
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            flexWrap: "wrap",
            paddingHorizontal: 16,
            paddingVertical: 16,
            gap: 12,
          }}>
          {outfitsData.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => {
                navigation.push.wardrobeDetails(item.id.toString(), true);
              }}
              style={{
                backgroundColor: Colors.white,
                borderRadius: 12,
                boxShadow: `0 2px 4px ${Colors.blackShadow}`,
              }}>
              <Image
                source={{ uri: item.imageUrl }}
                width={100}
                height={100}
                resizeMode="contain"
              />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  headerTitle: {
    fontFamily: Fonts.PoppinsBold,
    fontSize: 28,
    color: Colors.primary,
    textAlign: "center",
  },
});

export default OutfitComponents;
