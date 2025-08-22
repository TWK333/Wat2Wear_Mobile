import IconCloudyWeather from "../../assets/icons/WeatherIcons/IconCloudyWeather";
import IconDrizzleWeather from "../../assets/icons/WeatherIcons/IconDrizzleWeather";
import IconPartlyCloudyWeather from "../../assets/icons/WeatherIcons/IconPartlyCloudy";
import IconRainThunderWeather from "../../assets/icons/WeatherIcons/IconRainThunderWeather";
import IconRainyWeather from "../../assets/icons/WeatherIcons/IconRainyWeather";
import IconSnowyWeather from "../../assets/icons/WeatherIcons/IconSnowyWeather";
import IconSunnyWeather from "../../assets/icons/WeatherIcons/IconSunnyWeather";
import { WeatherPropsType } from "../../types/WeatherType";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Colors from "../../constants/Colors";
import Fonts from "../../constants/Fonts";
import extractDate from "../../util/extractDate";

const WeatherComponent = (props: WeatherPropsType) => {
  const { data, weatherEnums } = props;

  const getWeatherIcon = (type: string, size: number) => {
    if (!weatherEnums || Object.keys(weatherEnums).length === 0 || !type) {
      return null;
    }

    switch (type) {
      case weatherEnums.CLOUDY:
        return <IconCloudyWeather width={size} height={size} />;
      case weatherEnums.SNOWY:
        return <IconSnowyWeather width={size} height={size} />;
      case weatherEnums.SUNNY:
        return <IconSunnyWeather width={size} height={size} />;
      case weatherEnums.DRIZZLE:
        return <IconDrizzleWeather width={size} height={size} />;
      case weatherEnums.RAIN_THUNDER:
        return <IconRainThunderWeather width={size} height={size} />;
      case weatherEnums.RAINY:
        return <IconRainyWeather width={size} height={size} />;
      case weatherEnums.PARTLY_CLOUDY:
        return <IconPartlyCloudyWeather width={size} height={size} />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {data.length > 0 && (
        <>
          <Text style={styles.date}>Today, {data[0].date}</Text>
          <View style={styles.weatherContainer}>
            {/* Render Today (index 0) */}
            {data[0] && (
              <View style={[styles.weather, { paddingTop: 5 }]}>
                {getWeatherIcon(data[0].condition, 65)}
                <Text style={styles.todayTemperature}>
                  {data[0].minTemperature}/{data[0].maxTemperature} °C
                </Text>
              </View>
            )}
            <View style={styles.separator} />

            {/* Horizontal FlatList for rest (index !== 0) */}
            <FlatList
              data={data?.slice(1) || []}
              keyExtractor={(_, index) => (index + 1).toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.flatListContent}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
              renderItem={({ item }) => (
                <View style={styles.weather}>
                  <Text style={styles.nextDates}>{extractDate(item.date)}</Text>
                  {getWeatherIcon(item.condition, 45)}
                  <Text style={styles.nextTemperature}>
                    {item.minTemperature}/{item.maxTemperature} °C
                  </Text>
                </View>
              )}
            />
          </View>
        </>
      )}
    </View>
  );
};

const baseTemperature = {
  fontFamily: Fonts.PoppinsSemiBold,
  color: Colors.secondary,
  marginTop: 5,
};

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    height: 170,
    borderRadius: 10,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingTop: 9,
    paddingBottom: 16,
    boxShadow: `4px 4px 6px ${Colors.third}`,
  },
  date: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    color: Colors.primary,
  },
  weatherContainer: {
    flexDirection: "row",
  },
  flatListContent: {
    paddingHorizontal: 8,
  },
  weather: {
    height: 125,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 88,
  },
  nextDates: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 12,
    color: Colors.secondary,
  },
  todayTemperature: {
    ...baseTemperature,
    fontSize: 14,
  },
  nextTemperature: {
    ...baseTemperature,
    fontSize: 12,
  },
  separator: {
    width: 0.5,
    height: "30%",
    backgroundColor: Colors.lightGray,
    alignSelf: "center",
  },
});

export default WeatherComponent;
