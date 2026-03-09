import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { BASE_URL } from "../constants"
import type { IUser } from "../types"

const UserDetailPage = () => {

  const { id } = useParams()

  const [user, setUser] = useState<IUser | null>(null)

  const fetchUser = async () => {

    const res = await fetch(`${BASE_URL}/${id}`)
    const data = await res.json()

    setUser(data)
  }

  useEffect(() => {
    fetchUser()
  }, [])

  if (!user) return <p>Loading...</p>

  return (
    <div style={{ padding: 30 }}>

      <h2>{user.firstName} {user.lastName}</h2>

      <img src={user.image} width="200" />

      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Username: {user.username}</p>
      <p>Birth Date: {user.birthDate}</p>
      <p>University: {user.university}</p>
      <p>City: {user.address.city}</p>
      <p>Country: {user.address.country}</p>

    </div>
  )
}

export default UserDetailPage