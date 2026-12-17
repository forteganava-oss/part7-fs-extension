
import { create } from "zustand";
let timeoutId = null;
export const useNotificationStore = create((set) => {
  const showNotification = (text, type) => {
    if (timeoutId) clearTimeout(timeoutId);

    set((state) => ({
      notificationMessage: {
        ...state.notificationMessage,
        text,
        type,
      },
    }));
    timeoutId = setTimeout(() => {
      set({ notificationMessage: { text: null, type: null } });
      timeoutId = null;
    }, 5000);
  };
  return {
    notificationMessage: { text: null, type: null },
    error: (message) => showNotification(message, 'error'),
    success: (message) => showNotification(message, 'success'),
  };
});



export const notifyError = (message) =>  useNotificationStore.getState().error(message)
export const notifySuccess = (message) => useNotificationStore.getState().success(message)
export const useNotificationMessage = () => useNotificationStore(state => state.notificationMessage)
