import React, { useState } from "react";
import PermissionGate from "../components/PermissionGateComponents";

const PermissionProvider = ({ children }: { children: React.ReactNode }) => {
  const [permissionsGranted, setPermissionsGranted] = useState(false);

  if (!permissionsGranted) {
    return <PermissionGate onAllGranted={() => setPermissionsGranted(true)} />;
  }

  return <>{children}</>;
};

export default PermissionProvider;
