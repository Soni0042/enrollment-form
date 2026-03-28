// store/formStore.js
import { create } from "zustand";

export const useFormStore = create((set) => ({
  step1: null,
  step2: null,
  step3: null,

  setData: (step, data) =>
    set((state) => ({
      ...state,
      [step]: data,
    })),

  reset: () =>
    set({
      step1: null,
      step2: null,
      step3: null,
    }),
}));