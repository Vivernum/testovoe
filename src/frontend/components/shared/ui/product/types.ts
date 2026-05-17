import type { CatalogItem } from "../../../../types";

export type ProductItemProps = {
  item: CatalogItem;
  openModal: (item: CatalogItem) => void,
}