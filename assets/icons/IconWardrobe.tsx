import * as React from "react";
import Svg, { Path } from "react-native-svg";
import Colors from "../../constants/Colors";

const IconWardrobe = (props: any) => {
  return (
    <Svg
      width={20}
      height={22}
      viewBox="0 0 20 22"
      fill={props.focused ? props.color : "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M15.75.45c1.04 0 1.8.747 1.8 1.55v15c0 .803-.76 1.55-1.8 1.55h-.45v1h-1.35v-1h-3.937V.45h5.737zm-11.7 11H7.2v-3.9H4.05v3.9zm6.75 0h3.15v-3.9H10.8v3.9zm-8.1 7.1h-.45c-1.04 0-1.8-.747-1.8-1.55V2c0-.803.76-1.55 1.8-1.55h5.737v18.1H4.05v1H2.7v-1z"
        stroke={props.focused ? props.color : Colors.neutralGray}
        strokeWidth={props.focused ? 0 : 1}
      />
    </Svg>
  );
};

export default IconWardrobe;
