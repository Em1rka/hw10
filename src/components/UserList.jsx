export default function UserList({ users }) {
  if (users.length === 0) {
    return <p className="empty_text">Users not found</p>;
  }

  return (
    <div className="user_list">
      {users.map((user_item) => (
        <div className="user_item" key={user_item.id}>
          <p className="user_name">{user_item.name}</p>
        </div>
      ))}
    </div>
  );
}
