import { useSearchParams } from "react-router-dom";
import { useMemo, useCallback } from "react";

const DEFAULTS = {
  status: "all",
  priority: "",
  search: "",
  page: "1",
  pageSize: "10",
  sortBy: "createdAt",
  sortDir: "desc",
};

export function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Memoize params so the returned object identity is stable between renders
  // (prevents re-triggering effects that depend on `filters`).
  const params = useMemo(() => {
    const p = { ...DEFAULTS };
    for (const key of Object.keys(DEFAULTS)) {
      const value = searchParams.get(key);
      if (value !== null) p[key] = value;
    }
    return p;
  }, [searchParams.toString()]);

  const setParams = useCallback(
    (updates) => {
      const next = { ...params, ...updates };
      // reset page when filters (not page) change
      if (
        "status" in updates ||
        "priority" in updates ||
        "search" in updates ||
        "sortBy" in updates ||
        "sortDir" in updates ||
        "pageSize" in updates
      ) {
        next.page = "1";
      }
      setSearchParams(next, { replace: true });
    },
    [params, setSearchParams]
  );

  return [params, setParams];
}



