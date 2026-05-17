export type TProduct = {
  id: number,
  name: string,
  price: number,
  description?: string,
  weight?: number,
  unitType?: string,
};

export type CatalogItem = {
  id: number,
  idGroup: number | null,
  product: TProduct,
}

export type TGroup = {
  id: number,
  idParent: number | null,
  name: string,
  logo: string | null
};

export type TFilteredGroups = {
  catalogs: TGroup[],
  subGroups: TGroup[],
};

export type TData = {
  groups: TGroup[],
  items: CatalogItem[],
};