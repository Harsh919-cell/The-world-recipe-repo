import { useEffect, useState } from "react";
import { API_URL } from "../config";

const INITIAL_STATE = {
  url: null,
  data: null,
  loading: false,
  error: null,
};

export const useFetch = (url) => {
  const [state, setState] = useState(() => ({
    ...INITIAL_STATE,
    url: url || null,
    loading: Boolean(url),
  }));

  useEffect(() => {
    if (!url) {
      return undefined;
    }

    const controller = new AbortController();

    const fetchData = async () => {
      try {
        const finalUrl = url.startsWith("http") ? url : `${API_URL}${url}`;
        const response = await fetch(finalUrl, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const result = await response.json();

        if (!controller.signal.aborted) {
          setState({
            url,
            data: result,
            loading: false,
            error: null,
          });
        }
      } catch (err) {
        if (err.name !== "AbortError" && !controller.signal.aborted) {
          setState({
            url,
            data: null,
            loading: false,
            error: err.message || "Failed to fetch data.",
          });
        }
      }
    };

    fetchData();

    return () => controller.abort();
  }, [url]);

  if (!url) {
    return { data: null, loading: false, error: null };
  }

  if (state.url !== url) {
    return { data: null, loading: true, error: null };
  }

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
  };
};
