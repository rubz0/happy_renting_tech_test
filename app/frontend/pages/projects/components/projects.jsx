import { useLoaderData, Outlet, Link } from 'react-router-dom'
import { Table, Card } from '@components'
import { projectDecorator } from '@decorators'
import NewProjectBtn from './newProjectBtn.jsx'

const Projects = () => {
  const data = useLoaderData()

  const show = id => (
    <Link to={`${id}`} className="text-sky-600 hover:text-sky-900">
      Show
    </Link>
  )

  const edit = id => (
    <Link to={`edit/${id}`} className="text-sky-600 hover:text-sky-900">
      Edit
    </Link>
  )

  const destroy = id => (
    <Link to={`delete/${id}`} className="text-red-600 hover:text-red-900">
      Delete
    </Link>
  )

  const table = [
    { name: 'Title', key: 'title' },
    { name: 'Description', key: 'description' },
    { name: 'User ID', key: 'user_id' },
    { name: 'Created At', key: 'created_at' },
    { name: 'Updated At', key: 'updated_at' },
    { name: '', key: 'id', action: show },
    { name: '', key: 'id', action: edit },
    { name: '', key: 'id', action: destroy }
  ]

  return (
    <>
      <Card title="List of projects" action={<NewProjectBtn />}>
        <Table table={table} data={projectDecorator(data)} />
      </Card>
      <Outlet />
    </>
  )
}

export default Projects

