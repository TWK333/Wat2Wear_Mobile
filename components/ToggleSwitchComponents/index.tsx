import React, { memo, useEffect, useState } from "react";
import { Switch } from "react-native";
import Colors from "../../constants/Colors";

interface ToggleSwitchProps {
  value: boolean;
  onToggle: (val: boolean) => void;
  onColor?: string;
  offColor?: string;
  disabled?: boolean;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  value,
  onToggle,
  onColor = Colors.primary,
  offColor = Colors.third,
  disabled = false,
}) => {
  const [isEnabled, setIsEnabled] = useState<boolean>(value);

  useEffect(() => {
    setIsEnabled(value);
  }, [value]);

  return (
    <Switch
      value={isEnabled}
      onValueChange={() => {
        setIsEnabled(!isEnabled);
        onToggle(!isEnabled);
      }}
      disabled={disabled}
      trackColor={{
        false: offColor,
        true: onColor,
      }}
      thumbColor={value ? Colors.white : "#f4f3f4"}
      ios_backgroundColor={offColor}
    />
  );
};

export default memo(ToggleSwitch);
