import { Ionicons } from "@expo/vector-icons";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";
import { CategorySelectionType, MixAndMatchType } from "../../types/OutfitType";
import CategoryEnableModal from "../CategoryEnableModal";
import MixAndMatchComponents from "../MixAndMatchComponents";

interface OutfitCreationComponentsProps {
  enableCategorySelection: CategorySelectionType;
  setEnableCategorySelection: React.Dispatch<
    React.SetStateAction<CategorySelectionType>
  >;
  showEnableModal: boolean;
  setShowEnableModal: React.Dispatch<React.SetStateAction<boolean>>;
  handlePageChange: (page: number) => void;
  setSelectedClothingItems: React.Dispatch<
    React.SetStateAction<MixAndMatchType>
  >;
  setShowOutfitCanvas: React.Dispatch<React.SetStateAction<boolean>>;
}

const OutfitCreationComponents = ({
  enableCategorySelection,
  setEnableCategorySelection,
  showEnableModal,
  setShowEnableModal,
  handlePageChange,
  setSelectedClothingItems,
  setShowOutfitCanvas,
}: OutfitCreationComponentsProps) => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Outfit Mix & Match</Text>
        <Text style={styles.headerSubtitle}>Create your perfect outfits</Text>
      </View>

      <MixAndMatchComponents
        enableCategorySelection={enableCategorySelection}
        setSelectedClothingItems={setSelectedClothingItems}
      />

      {/* Options Button */}
      <View style={styles.optionsContainer}>
        {/* Left Circle */}
        <TouchableOpacity
          onPress={() => {
            handlePageChange(0);
          }}>
          <View style={styles.circleButton}>
            <Ionicons name="calendar" size={28} color={Colors.white} />
          </View>
        </TouchableOpacity>

        {/* Middle Circle */}
        <TouchableOpacity
          style={styles.middleCircleButton}
          onPress={() => setShowEnableModal(true)}>
          <Ionicons name="layers" size={36} color={Colors.white} />
        </TouchableOpacity>

        {/* Right Circle */}
        <TouchableOpacity
          onPress={() => {
            handlePageChange(2);
          }}>
          <View style={styles.circleButton}>
            <Ionicons name="shirt" size={28} color={Colors.white} />
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.createOutfitButton}
        onPress={() => {
          setShowOutfitCanvas(true);
        }}
        activeOpacity={0.8}>
        <View style={styles.createOutfitButtonContent}>
          <Text style={styles.createOutfitButtonText}>Create Outfits</Text>
        </View>
      </TouchableOpacity>

      {/* Spacing for bottom tab */}
      <View style={styles.bottomSpacing} />

      {/* Category Management Modal */}
      <View style={styles.modalContainer}>
        <CategoryEnableModal
          visible={showEnableModal}
          onClose={() => setShowEnableModal(false)}
          onUpdate={(category) => {
            setEnableCategorySelection((prev) => ({
              ...prev,
              [category]: !prev[category],
            }));
          }}
          initialValues={enableCategorySelection ?? {}}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  header: {
    alignSelf: "center",
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.gray,
    textAlign: "center",
  },
  optionsContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    gap: 16, // add space between circles
    marginTop: 24,
    marginBottom: 24,
  },
  circleButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.secondary,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: `0 4px 8px ${Colors.blackShadow}`,
    borderColor: Colors.dark,
    borderWidth: 0.5,
  },
  middleCircleButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.light,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: `0 4px 8px ${Colors.blackShadow}`,
    borderColor: Colors.dark,
    borderWidth: 0.5,
  },
  createOutfitButton: {
    backgroundColor: Colors.dark,
    marginHorizontal: 24,
    marginBottom: 8,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    boxShadow: `0 4px 8px ${Colors.blackShadow}`,
  },
  createOutfitButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    justifyContent: "center",
  },
  createOutfitButtonText: {
    color: Colors.white,
    fontFamily: Fonts.PoppinsBold,
    fontSize: 18,
  },
  bottomSpacing: {
    height: 100,
  },
  modalContainer: {
    flex: 1,
  },
});

export default OutfitCreationComponents;
