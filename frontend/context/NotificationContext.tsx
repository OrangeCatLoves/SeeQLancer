import React, { createContext, useContext, useState } from "react";
import { Alert, Snackbar } from "@mui/material";

export type NotificationType = "success" | "error" | "info" | "warning";

interface NotificationState {
  message: string;
  type: NotificationType;
}

interface NotificationContextProps {
  showNotification: (message: string, type?: NotificationType) => void;
}

const NotificationContext = createContext<NotificationContextProps | undefined>(
  undefined
);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [notification, setNotification] = useState<NotificationState | null>(
    null
  );
  const [open, setOpen] = useState(false);

  const showNotification = (
    message: string,
    type: NotificationType = "info"
  ) => {
    setNotification({ message, type });
    setOpen(true);
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      <Snackbar
        open={open}
        autoHideDuration={2000}
        onClose={() => setOpen(false)}
      >
        {notification ? (
          <Alert
            onClose={() => setOpen(false)}
            severity={notification.type}
            variant="filled"
          >
            {notification.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </NotificationContext.Provider>
  );
};

// Custom Hook to use notifications
export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotification must be used within a NotificationProvider"
    );
  }
  return context;
};
