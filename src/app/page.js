export default async function Home() {
  const res = await fetch("http://localhost:8000/users");
  const users = await res.json();
  console.log(users);

  return (
    <div>
      <h1>Total User: {users.length}</h1>
      <div className="border p-2 grid grid-cols-3">
        {users.map((user) => {
          return (
            <div key={user.id} className="border p-3 text-center m-2">
              <h1>{user.name}</h1>
              <h1>{user.email}</h1>
            </div>
          );
        })}
      </div>
    </div>
  );
}
