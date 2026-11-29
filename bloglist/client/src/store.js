import { create } from 'zustand'
import blogService from './services/blogs'

const useBlogStore = create((set, get) => ({
  blogs: [],
  actions: {
    like: async (id) => {
      const blog = get().blogs.find(b => b.id === id)
      const newBlog = { ...blog, likes: blog.likes + 1 }
      await blogService.update(id, newBlog)
      set(state => ({ blogs: state.blogs.map(b => b.id === id ? newBlog : b) }))
    },
    add: async (blog) => {
      const newBlog = await blogService.create(blog)
      const blogs = await blogService.getAll()
      set(() => ({ blogs }))
    },
    remove: async (id) => {
      await blogService.remove(id)
      set(state => ({ blogs: state.blogs.filter(b => b.id !== id) }))
    },
    initialize: async () => {
      const blogs = await blogService.getAll()
      set(() => ({ blogs }))
    }
  },
}))

//const useUserStore = create((set, get) => ({
//  user: null,
//  actions: {
//    like: async (id) => {
//      const blog = get().blogs.find(b => b.id === id)
//      const newBlog = { ...blog, likes: blog.likes + 1 }
//      await blogService.update(id, newBlog)
//      set(state => ({ blogs: state.blogs.map(b => b.id === id ? newBlog : b) }))
//    },
//    add: async (blog) => {
//      const newBlog = await blogService.create(blog)
//      set(state => ({ blogs: state.blogs.concat(newBlog) }))
//    },
//    remove: async (id) => {
//      await blogService.remove(id)
//      set(state => ({ blogs: state.blogs.filter(b => b.id !== id) }))
//    },
//    initialize: async () => {
//      const blogs = await blogService.getAll()
//      set(() => ({ blogs }))
//    }
//  },
//}))

const useNotificationStore = create((set) => ({
  message: null,
  actions: {
    setNotification: (value) => set(() => ({ message: value }))
  }
}))

export default useBlogStore

export const useBlogs = () => {
  const blogs = useBlogStore((state) => state.blogs)

  const sortedBlogs = blogs.toSorted((a, b) => b.likes - a.likes)

  return sortedBlogs
}

export const useUser = () => useBlogStore((state) => state.user)
export const useBlogActions = () => useBlogStore((state) => state.actions)

export const useNotification = () => useNotificationStore((state) => state.message)
export const useNotificationActions = () => useNotificationStore((state) => state.actions)