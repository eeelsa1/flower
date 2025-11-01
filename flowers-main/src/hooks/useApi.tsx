// hooks/useApi.ts
import { useState, useCallback } from "react";
import axios from "axios";

export const useApi = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(
    async (url: string, method = "GET", params = {}, config = {}) => {
      try {
        setLoading(true);
        let result;
        if (method === "GET") {
          result = await axios.get(url, { params, ...config });
        } else if (method === "POST") {
          result = await axios.post(url, params, config);
        } else if (method === "PUT") {
          result = await axios.put(url, params, config);
        } else if (method === "DELETE") {
          result = await axios.delete(url, { data: params, ...config });
        }
        setData(result.data);
        setError(null);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { data, error, loading, fetchData };
};
