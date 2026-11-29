import { useState, useEffect } from 'react'
import { Routes, Route, Link, useMatch } from 'react-router-dom'
import { Container, AppBar, Toolbar, Button } from '@mui/material'
import { useNotificationActions, useBlogs, useBlogActions } from "./store"
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import Notification from './components/Notification'
import LoginForm from './components/LoginForm'
import BlogForm from './components/BlogForm'
import BlogList from './components/BlogList'
import Togglable from './components/Togglable'
import LogoutButton from './components/LogoutButton'
import ErrorBoundary from './components/ErrorBoundary'

const App = () => {
  const [user, setUser] = useState(null)
  const blogs = useBlogs()
  const { initialize } = useBlogActions()
  const { setNotification } = useNotificationActions()

  const match = useMatch('/blogs/:id')
  const blog = match
    ? blogs.find(blog => blog.id === match.params.id)
    : null

  useEffect(() => {
    initialize()
  }, [initialize])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const loginWith = async (username, password) => {
    try {
      const user = await loginService.login({ username, password })
      window.localStorage.setItem(
        'loggedBlogappUser', JSON.stringify(user)
      )
      blogService.setToken(user.token)
      setUser(user)
    } catch {
      setNotification({ text: 'wrong username or password', type: 'error' })
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
  }

  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/" sx={style}>blogs</Button>
          {!user && (
            <Button color="inherit" component={Link} to="/login" sx={style}>login</Button>
          )}
          {user && (
            <Button color="inherit" component={Link} to="/create" sx={style}>new blog</Button>
          )}
          {user && (
            <LogoutButton onLogout={handleLogout} />
          )}
        </Toolbar>
      </AppBar>
      <Notification />
      
      <ErrorBoundary>
        <Routes>
          <Route path="/blogs/:id" element={
            <Blog blog={blog} user={user}/>
          } />
          <Route path="/login" element={
            <LoginForm onLogin={loginWith} user={user} />
          } />
          <Route path="/create" element={
            <BlogForm />
          } />
          <Route path="/" element={
            <BlogList />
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