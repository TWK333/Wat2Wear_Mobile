import { createSelector } from "@reduxjs/toolkit";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { createStructuredSelector } from "reselect";
import TotalItemsComponent from "../../../components/TotalItemsComponent";
import UpcomingOutfitsComponent from "../../../components/UpcomingOutfitsComponent";
import WeatherComponent from "../../../components/WeatherComponent";
import { API } from "../../../config/API";
import Colors from "../../../constants/Colors";
import { TotalItemsType } from "../../../constants/Enums";
import Fonts from "../../../constants/Fonts";
import { RootState } from "../../../redux";
import { apiService } from "../../../services/APIService";
import { TotalItemsPropsType } from "../../../types/TotalItemsType";
import { WeatherDataType } from "../../../types/WeatherType";
import handleErrorResponse from "../../../util/handleErrorResponse";
import LoadingOverlayComponents from "../../../components/LoadingOverlayComponents";

const dummyScheduledData = [
  {
    date: new Date("2025-07-27"),
    scheduledOutfits: [
      {
        url: "https://res.cloudinary.com/dfeci0jwr/image/upload/v1751220383/wat2wear/clothing_items/retouch_2025021018140586.webp",
      },
      {
        url: "https://res.cloudinary.com/dfeci0jwr/image/upload/v1751220383/wat2wear/clothing_items/retouch_2025021018140586.webp",
      },
      {
        url: "https://res.cloudinary.com/dfeci0jwr/image/upload/v1751220383/wat2wear/clothing_items/retouch_2025021018140586.webp",
      },
      {
        url: "https://res.cloudinary.com/dfeci0jwr/image/upload/v1751220383/wat2wear/clothing_items/retouch_2025021018140586.webp",
      },
      {
        url: "https://res.cloudinary.com/dfeci0jwr/image/upload/v1751220383/wat2wear/clothing_items/retouch_2025021018140586.webp",
      },
      {
        url: "https://res.cloudinary.com/dfeci0jwr/image/upload/v1751220383/wat2wear/clothing_items/retouch_2025021018140586.webp",
      },
    ],
  },
  {
    date: new Date("2025-07-28"),
    scheduledOutfits: [
      {
        url: "https://res.cloudinary.com/dfeci0jwr/image/upload/v1751220383/wat2wear/clothing_items/retouch_2025021018140586.webp",
      },
      {
        url: "https://res.cloudinary.com/dfeci0jwr/image/upload/v1751220383/wat2wear/clothing_items/retouch_2025021018140586.webp",
      },
    ],
  },
  {
    date: new Date("2025-11-29"),
    scheduledOutfits: [
      {
        url: "https://res.cloudinary.com/dfeci0jwr/image/upload/v1751220383/wat2wear/clothing_items/retouch_2025021018140586.webp",
      },
      {
        url: "https://res.cloudinary.com/dfeci0jwr/image/upload/v1751220383/wat2wear/clothing_items/retouch_2025021018140586.webp",
      },
    ],
  },
];

const WeatherComponentSelector = createStructuredSelector(
  {
    weatherEnums: (state: RootState) =>
      state?.appEnums?.enumValues["weather-forecasts"]?.WeatherEnum ?? {},
    location: (state: RootState) =>
      state.common?.location ?? { longitude: 0, latitude: 0 },
  },
  createSelector
);

const HomeScreen = () => {
  // Redux
  const { weatherEnums, location } = useSelector(WeatherComponentSelector);

  // State
  const [weatherData, setWeatherData] = useState<WeatherDataType[]>([]);
  const [totalItemsData, setTotalItemsData] = useState<TotalItemsPropsType>({
    [TotalItemsType.WARDROBE]: 0,
    [TotalItemsType.OUTFITS]: 0,
    [TotalItemsType.FAVOURITES]: 0,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    getWeatherForecasting();

    getTotals();
  }, []);

  const getWeatherForecasting = async () => {
    // Get latitude and longitude from the location object
    const latitude = location.latitude;
    const longitude = location.longitude;

    apiService
      .get(API.weatherForecasts.getDaily, {
        longitude,
        latitude,
      })
      .then((response) => {
        if (response.status === 200) {
          // Toast Successfull Message
          setWeatherData(response.data.data);
        }
      })
      .catch((error) => {
        // Toast error
        handleErrorResponse(error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const getTotals = () => {
    try {
      // Get Wardrobe and Favourite Wardrobe Totals
      apiService.get(API.clothingItems.totals).then((response) => {
        if (response.status === 200) {
          setTotalItemsData((prev) => ({
            ...prev,
            [TotalItemsType.WARDROBE]: response.data.data.totalClothingItems,
            [TotalItemsType.FAVOURITES]:
              prev.favourites + response.data.data.totalFavouriteItems, // Sum total favourite items
          }));
        }
      });

      // Get Outfits and Favourite Outfits Total
      apiService.get(API.outfits.totals).then((response) => {
        if (response.status === 200) {
          setTotalItemsData((prev) => ({
            ...prev,
            [TotalItemsType.OUTFITS]: response.data.data.totalOutfits,
            [TotalItemsType.FAVOURITES]:
              prev.favourites + response.data.data.totalFavouriteOutfits, // Sum total favourite items
          }));
        }
      });
    } catch (error) {
      handleErrorResponse(error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <LoadingOverlayComponents visible={isLoading} />

      <View>
        <WeatherComponent data={weatherData} weatherEnums={weatherEnums} />
        <View style={styles.weatherComponentsContainer}>
          {Object.entries(totalItemsData).map(([type, totalItems]) => (
            <TotalItemsComponent
              key={type}
              type={type as TotalItemsType}
              totalItems={totalItems}
            />
          ))}
        </View>
      </View>

      {/* Upcoming Outfits */}
      <View style={styles.upcomingOutfitsContainer}>
        <Text style={styles.upcomingOutfitsTitle}>
          <Text>Upcoming Outfits</Text>
        </Text>
        <View>
          {dummyScheduledData.map((scheduled) => (
            <UpcomingOutfitsComponent
              key={scheduled.date.toISOString()}
              date={scheduled.date}
              scheduledOutfits={scheduled.scheduledOutfits}
            />
          ))}
        </View>
      </View>
      <View style={{ height: 100 }}></View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 13,
    backgroundColor: Colors.background,
  },
  weatherComponentsContainer: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  upcomingOutfitsContainer: {
    marginTop: 32,
  },
  upcomingOutfitsTitle: {
    fontFamily: Fonts.PoppinsBold,
    fontSize: 16,
    color: Colors.primary,
    marginBottom: 8,
  },
});

export default HomeScreen;
