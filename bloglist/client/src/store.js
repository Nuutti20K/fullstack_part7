import { create } from 'zustand'
import blogService from './services/blogs'
import usersService from './services/users'
import persistentUserService from './services/persistentUser'

const useBlogStore = create((set, get) => ({
  blogs: [],
  actions: {
    like: async (id) => {
      const blog = get().blogs.find((b) => b.id === id)
      const newBlog = { ...blog, likes: blog.likes + 1 }
      await blogService.update(id, newBlog)
      set((state) => ({
        blogs: state.blogs.map((b) => (b.id === id ? newBlog : b)),
      }))
    },
    comment: async (id, comment) => {
      const blog = get().blogs.find((b) => b.id === id)
      const newBlog = { ...blog, comments: blog.comments.concat(comment) }
      await blogService.update(id, newBlog)
      set((state) => ({
        blogs: state.blogs.map((b) => (b.id === id ? newBlog : b)),
      }))
    },
    add: async (blog) => {
      await blogService.create(blog)
      const blogs = await blogService.getAll()
      set(() => ({ blogs }))
    },
    remove: async (id) => {
      await blogService.remove(id)
      set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) }))
    },
    initialize: async () => {
      const blogs = await blogService.getAll()
      set(() => ({ blogs }))
    },
  },
}))

const useUserStore = create((set) => ({
  user: null,
  actions: {
    login: async (credentials) => {
      const user = await persistentUserService.saveUser(credentials)
      set(() => ({ user }))
    },
    logout: () => {
      persistentUserService.removeUser()
      set(() => ({ user: null }))
    },
    initializeUser: async () => {
      const user = await persistentUserService.getUser()
      if (user) {
        set(() => ({ user }))
      }
    },
  },
}))

const useAllUserStore = create((set) => ({
  allUsers: [],
  actions: {
    initializeAllUsers: async () => {
      const allUsers = await usersService.getAll()
      set(() => ({ allUsers }))
    },
  },
}))

const useNotificationStore = create((set) => ({
  message: null,
  actions: {
    setNotification: (value) => set(() => ({ message: value })),
  },
}))

export default useBlogStore

export const useBlogs = () => {
  const blogs = useBlogStore((state) => state.blogs)

  const sortedBlogs = blogs.toSorted((a, b) => b.likes - a.likes)

  return sortedBlogs
}

export const useBlogActions = () => useBlogStore((state) => state.actions)

export const useUser = () => useUserStore((state) => state.user)
export const useUserActions = () => useUserStore((state) => state.actions)

export const useAllUsers = () => useAllUserStore((state) => state.allUsers)
export const useAllUserActions = () => useAllUserStore((state) => state.actions)

export const useNotification = () =>
  useNotificationStore((state) => state.message)
export const useNotificationActions = () =>
  useNotificationStore((state) => state.actions)
