import type { CatalogItem } from "../../../../types";

export type SearchInputProps = {
  items: CatalogItem[],
  openModal: (item: CatalogItem) => void
};