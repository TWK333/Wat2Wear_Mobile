import * as React from "react";
import Svg, { Path } from "react-native-svg";
import Colors from "../../constants/Colors";

const IconHome = (props: any) => {
  return (
    <Svg
      width={22}
      height={22}
      viewBox="0 0 22 22"
      fill={props.focused ? props.color : "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M9.997.5c.054 0 .11.02.157.062l3.268 2.926.834.747V2.396a.3.3 0 01.08-.207.237.237 0 01.17-.075h2.566c.06 0 .122.025.171.075a.3.3 0 01.08.207v4.585l.167.149 1.913 1.714h.001a.285.285 0 01.08.125c.017.05.02.105.01.158l-2.058 10.152a.29.29 0 01-.094.164.235.235 0 01-.152.057h-4.409a.237.237 0 01-.17-.075.302.302 0 01-.08-.208v-4.672c0-1.293-1.216-2.204-2.525-2.208h-.008a2.691 2.691 0 00-1.608.507l-.196.154a2.032 2.032 0 00-.526.685 2.094 2.094 0 00-.201.851v4.683a.302.302 0 01-.081.208.237.237 0 01-.17.075H2.809a.234.234 0 01-.15-.057.29.29 0 01-.095-.164L.506 9.131a.316.316 0 01.01-.16.285.285 0 01.08-.123v-.001L9.84.562A.235.235 0 019.997.5z"
        stroke={props.focused ? props.color : Colors.neutralGray}
      />
    </Svg>
  );
};

export default IconHome;
