import Box from "@mui/material/Box"
import type { IUser } from "../types"
import UserCard from "./UserCard"

interface Props {
  users: IUser[]
}

const UsersList = ({ users }: Props) => {

  return (
    <Box
      display="flex"
      flexWrap="wrap"
      gap={3}
      justifyContent="center"
    >

      {users.map((user) => (
        <UserCard key={user.id} user={user}/>
      ))}

    </Box>
  )
}

export default UsersList