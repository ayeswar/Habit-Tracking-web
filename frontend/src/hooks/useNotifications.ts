import { useEffect } from 'react';

export function useNotifications() {
  const requestPermission = async () => {
    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") {
      await Notification.requestPermission();
    }
  };

  const sendNotification = (title: string, body: string) => {
    if (Notification.permission === "granted") {
      new Notification(title, {
        body,
        icon: "/swords.png" // We don't have this but it's for completeness
      });
    }
  };

  useEffect(() => {
    requestPermission();
  }, []);

  return { sendNotification };
}
