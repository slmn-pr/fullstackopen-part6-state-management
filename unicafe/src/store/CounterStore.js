import { create } from "zustand";

export const CounterStore = create((set) => ({
  statistics: {
    good: 0,
    neutral: 0,
    bad: 0,
  },

  actions: {
    increaseGood: () =>
      set((state) => ({
        statistics: {
          ...state.statistics,
          good: state.statistics.good + 1,
        },
      })),

    increaseNeutral: () =>
      set((state) => ({
        statistics: {
          ...state.statistics,
          neutral: state.statistics.neutral + 1,
        },
      })),

    increaseBad: () =>
      set((state) => ({
        statistics: {
          ...state.statistics,
          bad: state.statistics.bad + 1,
        },
      })),
  },
}));

export const useCounterStatistics = () =>
  CounterStore((state) => state.statistics);

export const useCounterActions = () => CounterStore((state) => state.actions);
