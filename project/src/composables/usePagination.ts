import { ref, type Ref } from "vue";

export function usePagination<T>(
  fetchCallback: (page: number) => Promise<T[] | undefined>,
  itemsPerPage = 10,
) {
  const currentPage = ref(1);
  const isTotalLoaded = ref(false);
  const isLoading = ref(false);

  const items = ref([]) as Ref<T[]>;

  const loadMore = async () => {
    if (isLoading.value || isTotalLoaded.value) return;

    try {
      isLoading.value = true;
      currentPage.value++;

      const newItems = await fetchCallback(currentPage.value);

      if (!newItems?.length) {
        isTotalLoaded.value = true;
        return;
      }

      items.value = [...items.value, ...newItems];

      if (newItems.length < itemsPerPage) {
        isTotalLoaded.value = true;
      }
    } catch (error) {
      console.error("Ошибка пагинации:", error);
    } finally {
      isLoading.value = false;
    }
  };

  const resetPagination = (initialItems: T[] = []) => {
    currentPage.value = 1;
    isTotalLoaded.value = false;
    isLoading.value = false;
    items.value = initialItems;
  };

  return {
    currentPage,
    isTotalLoaded,
    isLoading,
    items,
    loadMore,
    resetPagination,
  };
}
