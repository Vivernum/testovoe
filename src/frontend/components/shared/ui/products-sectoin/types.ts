import type { CatalogItem, TGroup } from "../../../../types";

export type ProductsSectionProps = {
  items: CatalogItem[],
  subGroups: TGroup[],
  openModal: (item: CatalogItem) => void,
  filter: number | null,
  callback: (value: number | null) => void
};