import { useState, Fragment } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, Typography, Button, Link, TextField, List, ListItem, ListItemText } from '@mui/material'
import { useBlogActions, useUser } from '../store'

const Blog = ({ blog }) => {
  const user = useUser()
  const { like, comment, remove } = useBlogActions()
  const navigate = useNavigate()
  const [newComment, setComment] = useState('')

  const handleRemove = async () => {
    if (window.confirm(`remove blog ${blog.title} by ${blog.author}?`)) {
      remove(blog.id)
      navigate('/')
    }
  }

  const handleComment = async (event) => {
    event.preventDefault()
    await comment(blog.id, newComment)
    setComment('')
  }

  const handleLike = async () => {
    like(blog.id)
  }

  if(!blog) {
    return null
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h4" fontWeight="bold">
          {blog.title}
        </Typography>

        <Typography variant="subtitle1" color="text.secondary" mb={2}>
          By {blog.author}
        </Typography>
        <Link href={blog.url}>
          {blog.url}
        </Link>
        <Typography
          variant="body2"
          color="text.secondary"
          mt={2}
        >
          Added by {blog.user.name}
        </Typography>
        <Typography>
        likes {blog.likes}
        </Typography>
        {user && (
          <Button
            variant="contained"
            onClick={handleLike}
          >
            Like
          </Button>
        )}
        {user && user.username === blog.user.username && (
          <Button
            variant="outlined"
            color="error"
            onClick={handleRemove}
          >
            Remove
          </Button>
        )}
        <Typography>
        comments
        </Typography>
        {user && (
          <form onSubmit={handleComment}>
            <TextField
              label="add a comment"
              value={newComment}
              onChange={({ target }) => setComment(target.value)}
            />
            <Button type="submit" variant="contained" style={{ marginTop: 10 }}>
              add comment
            </Button>
          </form>
        )}
        <List>
          {blog.comments.map((c, index) =>
            <Fragment key={index}>
              <ListItem>
                <ListItemText primary={c} />
              </ListItem>
            </Fragment>
          )}
        </List>
      </CardContent>
    </Card>
  )

}

export default Blog
