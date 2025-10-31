import { User } from "@common/shared-types";
import { useEffect, useState } from "react";

/* interface ApiResponse<T> {
  data: T;
  error?: string;
} */


function App() {
  /* const user: User = {
    id: "1",
    email: "mani@mail.com",
    name: "manika"
  } */
  const [user, setUser] = useState<User[]>()

  useEffect(() => {
    fetch('http://localhost:3000/users')
      .then(res => res.json())
      .then((data: User[]) => {
        console.log(data);
        setUser(data)
      })
  }, [])

  return (
    <>
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
      <ol>
        {
          user && user.map(u => <li key={u.id}>{u.email}</li>)
        }
      </ol>
    </>
  )
}

export default App
