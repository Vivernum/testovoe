import { defineStore } from "pinia";
import { computed, ref } from "vue";

const useCatalogStore = defineStore('catalog', () => {
  const items = ref<CatalogItem[]>([]);
  const isCatalogLoaded = ref<boolean>(false);
  
  const catalogs = ref<TGroup[]>([]);
  const subGroups = ref<TGroup[]>([]);

  const updateCatalogItems = (data: TData) => {
    items.value = [...data.items];

    catalogs.value = data.groups.filter(group => group.idParent === null);
    subGroups.value = data.groups.filter(group => group.idParent !== null);
    isCatalogLoaded.value = true;
  };

  const searchQuery = ref<string>('');
  const filteredItems = computed(() => {
    if (searchQuery.value === '') return [];
    return items.value.filter(item => item.product.name.toLowerCase().includes(searchQuery.value.toLowerCase()))
  });
  const setSearchQuery = (value: string) => {
    searchQuery.value = value;
  };

  const filter = ref<number | null>(null);
  const filterChangeHandler = (value: number | null) => {
    filter.value = value;
  };
  const filteredProducts = computed(() => {
    if (!filter.value) return {
      items: items.value,
      groups: [],
    }

    return {
      items: items.value.filter(item => item.idGroup === filter.value),
      groups: subGroups.value.filter(group => group.idParent === filter.value),
    }
  })

  return {
    items,
    catalogs,
    subGroups,
    filter,
    filterChangeHandler,
    filteredProducts,
    isCatalogLoaded,
    updateCatalogItems,
    searchQuery,
    setSearchQuery,
    filteredItems,
  };
});

export default useCatalogStore;