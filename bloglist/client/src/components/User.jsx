import { Fragment } from 'react'
import {
  Card,
  CardContent,
  Typography,
  Button,
  Link,
  List,
  ListItem,
  ListItemText,
} from '@mui/material'

const User = ({ user }) => {
  if (!user) {
    return null
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h4" fontWeight="bold">
          {user.name}
        </Typography>
        <Typography variant="h6" color="text.secondary" mb={2}>
          added blogs
        </Typography>
        <List>
          {user.blogs.map((blog) => (
            <Fragment key={blog.id}>
              <ListItem>
                <ListItemText primary={blog.title} />
              </ListItem>
            </Fragment>
          ))}
        </List>
      </CardContent>
    </Card>
  )
}

export default User
