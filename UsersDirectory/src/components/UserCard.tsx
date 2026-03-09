import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import CardMedia from "@mui/material/CardMedia"
import { Link } from "react-router-dom"
import type { IUser } from "../types"

interface Props {
  user: IUser
}

const UserCard = ({ user }: Props) => {

  return (
    <Link to={`/user/${user.id}`} style={{ textDecoration: "none" }}>
      <Card sx={{ width: 250 }}>

        <CardMedia
          component="img"
          height="200"
          image={user.image}
        />

        <CardContent>

          <Typography variant="h6">
            {user.firstName} {user.lastName}
          </Typography>

          <Typography>
            Age: {user.age}
          </Typography>

          <Typography>
            City: {user.address.city}
          </Typography>

        </CardContent>

      </Card>
    </Link>
  )
}

export default UserCard