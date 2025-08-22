import * as React from "react";
import Svg, { Path } from "react-native-svg";
import Colors from "../../constants/Colors";

const IconEdit = (props: any) => (
  <Svg
    width={19}
    height={19}
    viewBox="0 0 19 19"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}>
    <Path
      d="M15.0322 1.59277L17.4072 3.96777L15.5967 5.77911L13.2217 3.40411L15.0322 1.59277ZM6.33337 12.6666H8.70837L14.4773 6.89773L12.1022 4.52273L6.33337 10.2916V12.6666Z"
      fill={Colors.primary}
    />
    <Path
      d="M15.0417 15.0417H6.45842C6.43783 15.0417 6.41646 15.0496 6.39588 15.0496C6.36975 15.0496 6.34363 15.0425 6.31671 15.0417H3.95833V3.95833H9.37888L10.9622 2.375H3.95833C3.08512 2.375 2.375 3.08433 2.375 3.95833V15.0417C2.375 15.9157 3.08512 16.625 3.95833 16.625H15.0417C15.4616 16.625 15.8643 16.4582 16.1613 16.1613C16.4582 15.8643 16.625 15.4616 16.625 15.0417V8.1795L15.0417 9.76283V15.0417Z"
      fill={Colors.primary}
    />
  </Svg>
);
export default IconEdit;
