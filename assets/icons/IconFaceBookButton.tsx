import * as React from "react";
import Svg, { G, Rect, Path, Defs } from "react-native-svg";

const IconFacebookButton = (props: any) => {
  return (
    <Svg
      width={57}
      height={56}
      viewBox="0 0 57 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G filter="url(#filter0_d_713_1906)">
        <Rect
          x={10}
          y={10}
          width={36.3721}
          height={36}
          rx={10}
          fill="#1976D2"
        />
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M32.5 20h-2.4c-2.2 0-4 1.8-4 4v1.5h-2v3h2v8h3v-8h2.4l0.6-3h-3v-1.5c0-0.6 0.4-1 1-1h2V20z"
          fill="#fff"
        />
      </G>
      <Defs></Defs>
    </Svg>
  );
};

export default IconFacebookButton;
