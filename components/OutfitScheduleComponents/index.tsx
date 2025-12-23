import { Ionicons } from "@expo/vector-icons";
import { createSelector } from "@reduxjs/toolkit";
import React, { useCallback, useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  FlatList,
} from "react-native";
import { Calendar } from "react-native-calendars";
import { useSelector } from "react-redux";
import { createStructuredSelector } from "reselect";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";
import { RootState } from "../../redux";
import { OutfitScheduleType, OutfitType } from "../../types/OutfitType";
import OutfitSelectionModal from "../OutfitSelectionModal";
import { apiService } from "../../services/APIService";
import { API } from "../../config/API";

const wardrobeSelector = createStructuredSelector(
  {
    outfitsData: (state: RootState) => state.outfit?.outfitValues ?? [],
    scheduleData: (state: RootState) =>
      state.outfit?.outfitScheduleValues ?? [],
  },
  createSelector
);

const OutfitScheduleComponents = ({
  onScheduleOutfit,
  onEditOutfit,
  onDeleteOutfit,
}: {
  onScheduleOutfit: (selectedOutfit: OutfitType, selectedDate: string) => void;
  onEditOutfit: (selectedOutfitId: string, outfitScheduleId: string) => void;
  onDeleteOutfit: (outfitScheduleId: string) => void;
}) => {
  // Redux
  const { outfitsData, scheduleData } = useSelector(wardrobeSelector);

  // State
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [showOutfitSelectionModal, setShowOutfitSelectionModal] =
    useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [outfitScheduleId, setOutfitScheduleId] = useState<string>();
  const [outfitScheduleData, setOutfitScheduleData] = useState<
    OutfitScheduleType[]
  >([]);

  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  const todayString = today.toISOString().split("T")[0]; // Get today's date in "YYYY-MM-DD" format

  useEffect(() => {
    getOutfitScheduleData();
  }, [scheduleData]);

  const getOutfitScheduleData = async () => {
    await apiService
      .get(API.outfitSchedules.list)
      .then((response) => {
        if (response.status === 200) {
          setOutfitScheduleData(response.data.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Handle scheduling outfit
  const handleScheduleOutfit = useCallback(
    (selectedOutfit: OutfitType) => {
      if (!selectedDate) {
        return;
      }

      if (isEditing && outfitScheduleId) {
        onEditOutfit(selectedOutfit.id, outfitScheduleId);
        setIsEditing(false);
        setOutfitScheduleId("");
      } else {
        onScheduleOutfit(selectedOutfit, selectedDate);
      }
    },
    [selectedDate, isEditing, outfitScheduleId]
  );

  const handleDeleteScheduledOutfit = (outfitScheduleId: string) => {
    if (selectedDate) {
      onDeleteOutfit(outfitScheduleId);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Outfit Planner</Text>
        <Text style={styles.headerSubtitle}>schedule your perfect outfits</Text>
      </View>

      <Calendar
        onDayPress={(day) => {
          setSelectedDate(day.dateString); // example: "2025-08-24"
        }}
        markedDates={{
          [selectedDate]: {
            selected: true,
            selectedColor: Colors.primary,
            disableTouchEvent: true,
          },
        }}
        theme={{
          selectedDayBackgroundColor: Colors.primary,
          todayTextColor: Colors.light,
          arrowColor: Colors.dark,
          monthTextColor: Colors.dark,
          indicatorColor: Colors.primary,
          textDayFontFamily: Fonts.PoppinsMedium,
          textMonthFontFamily: Fonts.PoppinsSemiBold,
        }}
        style={styles.calendar}
      />

      {selectedDate && (
        <View style={styles.selectedDateContainer}>
          <View style={styles.selectedDateHeader}>
            <Text style={styles.selectedText}>Scheduled Outfit:</Text>
            {selectedDate >= todayString && (
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => setShowOutfitSelectionModal(true)}>
                <Ionicons name="add" size={20} color={Colors.white} />
              </TouchableOpacity>
            )}
          </View>

          {outfitScheduleData
            .filter((item) => item.scheduleDate === selectedDate)
            .map((scheduleItem, index) => {
              return (
                <View
                  key={`scheduled-outfit-wrapper-${index}`}
                  style={styles.outfitDetailsContainer}>
                  <View style={styles.outfitHeader}>
                    <Text style={styles.outfitTitle}>Outfit {index + 1}</Text>
                    {selectedDate >= todayString && (
                      <View style={styles.actionButtons}>
                        <TouchableOpacity
                          onPress={() => {
                            setIsEditing(true);
                            setOutfitScheduleId(scheduleItem.id);
                            setShowOutfitSelectionModal(true);
                          }}>
                          <Text style={styles.actionButtonText}>Edit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => {
                            handleDeleteScheduledOutfit(scheduleItem.id);
                          }}>
                          <Text style={styles.actionButtonText}>Delete</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>

                  <View
                    key={`schedule-${scheduleItem.id}`}
                    style={styles.outfitImageContainer}>
                    <FlatList
                      data={scheduleItem.outfit.clothingItems}
                      keyExtractor={(item) => `outfit-${item.id}`}
                      renderItem={({ item }) => (
                        <Image
                          source={{
                            uri: item.imageUrl,
                          }}
                          width={60}
                          height={55}
                        />
                      )}
                      horizontal
                      showsHorizontalScrollIndicator={false}
                    />
                  </View>
                </View>
              );
            })}
        </View>
      )}

      {/* Outfit Selection Modal */}
      <OutfitSelectionModal
        visible={showOutfitSelectionModal}
        onClose={() => setShowOutfitSelectionModal(false)}
        outfits={outfitsData}
        onSchedule={handleScheduleOutfit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 13,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontFamily: Fonts.PoppinsBold,
    fontSize: 28,
    color: Colors.primary,
    textAlign: "center",
  },
  headerSubtitle: {
    fontFamily: Fonts.PoppinsRegular,
    fontSize: 16,
    color: Colors.neutralGray,
    textAlign: "center",
  },
  selectedDateContainer: {
    alignItems: "center",
    marginTop: 24,
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 16,
  },
  selectedDateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 24,
  },
  addButton: {
    width: 24,
    height: 24,
    backgroundColor: Colors.dark,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    boxShadow: `0 2px 4px ${Colors.blackShadow}`,
  },
  addButtonText: {
    color: Colors.white,
    fontSize: 20,
    fontFamily: Fonts.PoppinsBold,
    lineHeight: 20,
  },
  outfitDetailsContainer: {
    width: "100%",
  },
  selectedText: {
    color: Colors.dark,
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
  },
  calendar: {
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  outfitHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  outfitTitle: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 14,
    color: Colors.primary,
    paddingLeft: 8,
  },
  actionButtons: {
    paddingLeft: 8,
    flexDirection: "row",
    gap: 8,
  },
  actionButtonText: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 14,
    color: Colors.light,
    paddingLeft: 8,
  },
  outfitImageContainer: {
    marginBottom: 24,
    borderRadius: 16,
    width: "100%",
    paddingVertical: 8,
    boxShadow: `0 4px 4px ${Colors.blackShadow}`,
  },
});

export default OutfitScheduleComponents;
