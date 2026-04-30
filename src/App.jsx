import { useMemo, useState } from "react";
import SearchInput from "./components/SearchInput.jsx";
import UserList from "./components/UserList.jsx";
import useFetch from "./hooks/useFetch.js";
import { getUsers } from "./services/userService.js";

export default function App() {
  const [search_query, set_search_query] = useState("");
  const {
    data: users_data,
    loading: users_loading,
    error: users_error,
  } = useFetch(getUsers);

  const filtered_users = useMemo(() => {
    const normalized_query = search_query.trim().toLowerCase();

    if (!normalized_query) {
      return users_data;
    }

    return users_data.filter((user_item) =>
      user_item.name.toLowerCase().includes(normalized_query)
    );
  }, [users_data, search_query]);

  return (
    <main className="users_page">
      <h1 className="users_title">Users</h1>

      <SearchInput
        value={search_query}
        onChange={set_search_query}
        placeholder="Search user"
      />

      {users_loading && <p className="loading_text">Loading...</p>}
      {users_error && <p className="error_text">{users_error}</p>}

      {!users_loading && !users_error && <UserList users={filtered_users} />}
    </main>
  );
}
