import * as React from "react";
import Svg, { Path } from "react-native-svg";
import Colors from "../../constants/Colors";

const IconImages = (props: any) => (
  <Svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Path
      d="M14.8333 7.71949V16.1161C14.8333 16.3506 14.7455 16.5754 14.5893 16.7411C14.433 16.9069 14.221 17 14 17H2.33333C2.11232 17 1.90036 16.9069 1.74408 16.7411C1.5878 16.5754 1.5 16.3506 1.5 16.1161V3.74213C1.5 3.50772 1.5878 3.28291 1.74408 3.11715C1.90036 2.9514 2.11232 2.85828 2.33333 2.85828H9.985"
      stroke={Colors.white}
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M4 12.152L6.5 8.60336L7.75 9.92914L9.20833 7.49854L12.3333 12.152H4Z"
      fill={Colors.white}
      stroke={Colors.white}
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M13.1665 2.85831H16.4998M14.8311 1V4.53543"
      stroke={Colors.white}
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default IconImages;
