import * as React from "react";
import Svg, { Path } from "react-native-svg";
import Colors from "../../constants/Colors";

const IconFavourites = (props: any) => {
  return (
    <Svg
      width={24}
      height={21}
      viewBox="0 0 24 21"
      fill={props.focused ? props.color : "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M13.408.5c1.276 0 2.497.506 3.429 1.405l.183.186.173.194A5.58 5.58 0 0118.5 5.894a5.56 5.56 0 01-1.48 3.8v.001l-7.136 7.646-.364.39-.367-.39L1.98 9.697A5.563 5.563 0 01.5 5.894c0-1.421.53-2.79 1.48-3.803l.183-.186A4.938 4.938 0 015.592.5c1.36 0 2.659.577 3.611 1.59h.001l.296.316.296-.315h0C10.75 1.077 12.048.5 13.409.5zm2.239 3.737c.208.314.357.669.435 1.044.077.374.08.758.017 1.132l.055.022c.067-.394.063-.8-.018-1.194a3.136 3.136 0 00-.434-1.062l-.056.058zm-1.742-1.181c.102.02.202.046.3.078l.054-.109a2.633 2.633 0 00-.354-.094v.125z"
        stroke={props.focused ? props.color : Colors.neutralGray}
        strokeWidth={props.focused ? 0 : 1.2}
      />
    </Svg>
  );
};

export default IconFavourites;
