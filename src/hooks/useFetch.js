import { useEffect, useState } from "react";

export default function useFetch(fetch_function) {
  const [data, set_data] = useState([]);
  const [loading, set_loading] = useState(true);
  const [error, set_error] = useState("");

  useEffect(() => {
    let is_active = true;

    async function load_data() {
      try {
        set_loading(true);
        set_error("");

        const result = await fetch_function();

        if (is_active) {
          set_data(result);
        }
      } catch (request_error) {
        if (is_active) {
          set_error(request_error.message || "Failed to load data");
        }
      } finally {
        if (is_active) {
          set_loading(false);
        }
      }
    }

    load_data();

    return () => {
      is_active = false;
    };
  }, [fetch_function]);

  return { data, loading, error };
}
