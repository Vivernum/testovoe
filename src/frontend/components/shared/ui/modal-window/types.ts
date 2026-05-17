import type { CatalogItem } from "../../../../types";

export type ModalWindowProps = {
  isOpen: boolean;
  item: CatalogItem | null;
  closeModal: () => void;
}