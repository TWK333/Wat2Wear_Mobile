export type WeatherDataType = {
  date: string;
  condition: string;
  minTemperature: number;
  maxTemperature: number;
};

export type WeatherForecastsQueryType = {
  latitude: number;
  longitude: number;
};

export type WeatherPropsType = {
  data: WeatherDataType[];
  weatherEnums: {
    [key: string]: string;
  };
};
