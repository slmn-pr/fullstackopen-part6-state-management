import { create } from "zustand";

let timeoutId;

const useNotificationStore = create((set) => ({
  message: "",
  actions: {
    show: (message) => {
      clearTimeout(timeoutId);
      set({ message });
      timeoutId = setTimeout(() => set({ message: "" }), 5000);
    },
  },
}));

export const useNotification = () =>
  useNotificationStore((state) => state.message);

export const notify = (message) =>
  useNotificationStore.getState().actions.show(message);
