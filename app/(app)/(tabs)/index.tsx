import { useFocusEffect } from "@react-navigation/native";
import { createSelector } from "@reduxjs/toolkit";
import { memo, useCallback, useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { createStructuredSelector } from "reselect";
import LoadingOverlayComponents from "../../../components/LoadingOverlayComponents";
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

const defaultLocation = { longitude: 0, latitude: 0 };

const homeSelector = createStructuredSelector(
  {
    weatherEnums: (state: RootState) =>
      state?.appEnums?.enumValues["weather-forecasts"]?.WeatherEnum ?? {},
    location: (state: RootState) => state.common?.location ?? defaultLocation,
  },
  createSelector
);

const HomeScreen = () => {
  // Redux
  const { weatherEnums, location } = useSelector(homeSelector);

  // State
  const [weatherData, setWeatherData] = useState<WeatherDataType[]>([]);
  const [totalItemsData, setTotalItemsData] = useState<TotalItemsPropsType>({
    [TotalItemsType.WARDROBE]: 0,
    [TotalItemsType.OUTFITS]: 0,
    [TotalItemsType.FAVOURITES]: 0,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getWeatherForecasting = async () => {
    if (weatherData && weatherData.length > 0) return;
    // Get latitude and longitude from the location object
    const latitude = location.latitude;
    const longitude = location.longitude;

    return apiService
      .get(API.weatherForecasts.getDaily, { longitude, latitude })
      .then((response) => {
        if (response.status === 200) {
          setWeatherData(response.data.data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const getTotals = useCallback(async () => {
    try {
      const [wardrobeRes, outfitsRes] = await Promise.all([
        apiService.get(API.clothingItems.totals),
        apiService.get(API.outfits.totals),
      ]);
      if (wardrobeRes.status === 200 && outfitsRes.status === 200) {
        setTotalItemsData({
          [TotalItemsType.WARDROBE]: wardrobeRes.data.data.totalClothingItems,
          [TotalItemsType.OUTFITS]: outfitsRes.data.data.totalOutfits,
          [TotalItemsType.FAVOURITES]:
            wardrobeRes.data.data.totalFavouriteItems +
            outfitsRes.data.data.totalFavouriteOutfits,
        });
      }
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    setIsLoading(true);
    const fetchData = async () => {
      try {
        await Promise.all([getWeatherForecasting(), getTotals()]);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [getTotals]);

  useFocusEffect(
    useCallback(() => {
      // Refresh totals whenever the Home tab comes into focus
      getTotals();
    }, [getTotals])
  );

  if (isLoading) {
    return <LoadingOverlayComponents visible={isLoading} />;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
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
          <UpcomingOutfitsComponent />
        </View>
      </View>
      <View style={{ height: 100 }}></View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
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

export default memo(HomeScreen);
