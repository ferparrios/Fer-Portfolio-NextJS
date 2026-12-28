import { useState, useSyncExternalStore } from "react";

const query = "(max-width: 1024px)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getPageSize() {
  return window.matchMedia(query).matches ? 2 : 6;
}

// React uses this same snapshot for SSR and the first client render.
function getServerPageSize() {
  return 6;
}

export function useProjectPagination(total: number) {
  const size = useSyncExternalStore(subscribe, getPageSize, getServerPageSize);
  // Keep the selected project in view when crossing the breakpoint.
  const [anchor, setAnchor] = useState(0);
  const pagesCount = Math.ceil(total / size);
  const currentPage = Math.floor(anchor / size);
  const startIndex = currentPage * size;

  return {
    currentPage,
    pagesCount,
    startIndex,
    endIndex: startIndex + size,
    handlePrevPage: () => setAnchor(Math.max(0, startIndex - size)),
    handleNextPage: () => {
      if (currentPage + 1 < pagesCount) setAnchor(startIndex + size);
    },
  };
}
