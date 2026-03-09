import { useEffect, useState } from "react"
import type { IUser } from "../types"
import { BASE_URL } from "../constants"
import UsersList from "../components/UsersList"
import SearchBar from "../components/SearchBar"

const UsersPage = () => {

  const [users, setUsers] = useState<IUser[]>([])

  const fetchUsers = async () => {

    const res = await fetch(BASE_URL)
    const data = await res.json()

    setUsers(data.users)
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div style={{ padding: 30 }}>

      <h1>Users Directory</h1>

      <SearchBar setUsers={setUsers} />

      <UsersList users={users} />

    </div>
  )
}

export default UsersPage