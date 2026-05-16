type TProduct = {
  id: number,
  name: string,
  price: number,
  description?: string,
  weight?: number,
  unitType?: string,
};

type CatalogItem = {
  id: number,
  idGroup: number | null,
  product: TProduct,
}

type TGroup = {
  id: number,
  idParent: number | null,
  name: string,
  logo: string | null
};

type TData = {
  groups: TGroup[],
  items: CatalogItem[],
};

interface Window {
  electronAPI: {
    getCatalog: () => Promise<TData>;
  }
}