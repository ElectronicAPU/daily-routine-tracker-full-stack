import { create } from "zustand";

export type ModalName = "routine" | null;

export type UIStates = {
  modal: ModalName;
  openModal: (name: Exclude<ModalName, null>) => void;
  closeModal: () => void;
};

export const useUiStore = create<UIStates>((set) => ({
  modal: null,
  openModal: (name) => set({ modal: name }),
  closeModal: () => set({ modal: null }),
}));
