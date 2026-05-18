import { useEffect, useState } from "react"
import "./App.css"

function App() {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")

      .then((response) => response.json())

      .then((data) => {
        setUsers(data)
        setLoading(false)
      })

      .catch(() => {
        setError("Failed to fetch data")
        setLoading(false)
      })

  }, [])

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container">

      <h1 className="title">User Directory</h1>

      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      <div className="card-container">

        {!loading && !error &&

          filteredUsers.map((user) => (

            <div className="card" key={user.id}>

              <h2>{user.name}</h2>

              <p>📧 {user.email}</p>

              <p>📱 {user.phone}</p>

              <p>🌐 {user.website}</p>

            </div>

          ))
        }

      </div>

    </div>
  )
}

export default App