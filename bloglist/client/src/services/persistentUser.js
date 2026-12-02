import blogService from './blogs'
import loginService from './login'

const getUser = () => {
  const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
  if (loggedUserJSON) {
    const user = JSON.parse(loggedUserJSON)
    blogService.setToken(user.token)
    return user
  }
  return null
}

const saveUser = async (credentials) => {
  const user = await loginService.login(credentials)
  window.localStorage.setItem(
    'loggedBlogappUser', JSON.stringify(user)
  )
  blogService.setToken(user.token)
  return user
}

const removeUser = async () => {
  window.localStorage.removeItem('loggedBlogappUser')
}

export default { getUser, saveUser, removeUser }