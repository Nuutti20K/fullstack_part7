import { useEffect } from 'react'
import { Routes, Route, Link, useMatch } from 'react-router-dom'
import { Container, AppBar, Toolbar, Button } from '@mui/material'
import { useBlogs, useBlogActions, useUser, useUserActions, useAllUserActions, useAllUsers } from './store'
import Blog from './components/Blog'
import Notification from './components/Notification'
import LoginForm from './components/LoginForm'
import BlogForm from './components/BlogForm'
import BlogList from './components/BlogList'
import UserList from './components/UserList'
import User from './components/User'
import Togglable from './components/Togglable'
import LogoutButton from './components/LogoutButton'
import ErrorBoundary from './components/ErrorBoundary'

const App = () => {
  const user = useUser()
  const blogs = useBlogs()
  const allUsers = useAllUsers()
  const { initialize } = useBlogActions()
  const { initializeUser, logout } = useUserActions()
  const { initializeAllUsers } = useAllUserActions()

  const matchBlog = useMatch('/blogs/:id')
  const blog = matchBlog
    ? blogs.find(blog => blog.id === matchBlog.params.id)
    : null

  const matchUser = useMatch('/users/:id')
  const matchedUser = matchUser
    ? allUsers.find(user => user.id === matchUser.params.id)
    : null

  useEffect(() => {
    initialize()
  }, [initialize])

  useEffect(() => {
    initializeUser()
  }, [initializeUser])

  useEffect(() => {
    initializeAllUsers()
  }, [initializeAllUsers])

  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/" sx={style}>blogs</Button>
          <Button color="inherit" component={Link} to="/users" sx={style}>users</Button>
          {!user && (
            <Button color="inherit" component={Link} to="/login" sx={style}>login</Button>
          )}
          {user && (
            <Button color="inherit" component={Link} to="/create" sx={style}>new blog</Button>
          )}
          {user && (
            <LogoutButton onLogout={logout} />
          )}
        </Toolbar>
      </AppBar>
      <Notification />

      <ErrorBoundary>
        <Routes>
          <Route path="/blogs/:id" element={
            <Blog blog={blog} />
          } />
          <Route path="/users/:id" element={
            <User user={matchedUser} />
          } />
          <Route path="/login" element={
            <LoginForm />
          } />
          <Route path="/create" element={
            <BlogForm />
          } />
          <Route path="/" element={
            <BlogList />
          } />
          <Route path="/users" element={
            <UserList />
          } />
          <Route path="*" element={
            <h1>404  page not found</h1>
          } />
        </Routes>
      </ErrorBoundary>
    </Container>

  )
}

export default App