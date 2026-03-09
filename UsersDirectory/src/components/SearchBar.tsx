import TextField from "@mui/material/TextField"
import type { IUser } from "../types"
import { BASE_URL } from "../constants"

interface Props {
  setUsers: (users: IUser[]) => void
}

const SearchBar = ({ setUsers }: Props) => {

  const searchUsers = async (value: string) => {

    const res = await fetch(`${BASE_URL}/search?q=${value}`)
    const data = await res.json()

    setUsers(data.users)
  }

  return (
    <TextField
      label="Search user"
      variant="outlined"
      fullWidth
      sx={{ marginBottom: 3 }}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
        searchUsers(e.target.value)
}
    />
  )
}

export default SearchBar