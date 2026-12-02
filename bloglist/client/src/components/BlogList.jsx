import { Link } from 'react-router-dom'
import { useBlogs } from '../store'

const BlogList = () => {
  const blogs = useBlogs()

  return (
    <div>
      <h2>blogs</h2>
      {blogs.map((blog) => (
        <li key={blog.id}>
          <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
        </li>
      ))}
    </div>
  )
}

export default BlogList
