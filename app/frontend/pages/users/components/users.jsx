import { useState, useEffect, useCallback } from 'react'
import { useLoaderData, Outlet, Link } from 'react-router-dom'
import { Table, Card } from '@components'
import { userDecorator } from '@decorators'
import { getUsers } from '@actions/userActions'
import NewUserBtn from './newUserBtn.jsx'

// Debounce hook - delays value updates
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

// Table action functions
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

const Users = () => {
  const initialData = useLoaderData() || []
  const [data, setData] = useState(initialData)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const debouncedSearch = useDebounce(searchQuery.trim(), 300)

  // Fetch users when debounced search query changes
  useEffect(() => {
    if (debouncedSearch === '') {
      setData(initialData)
      return
    }

    setLoading(true)
    getUsers(debouncedSearch)
      .then(users => setData(Array.isArray(users) ? users : []))
      .catch(() => {
        // Error handled silently - data remains unchanged
      })
      .finally(() => setLoading(false))
  }, [debouncedSearch, initialData])

  const handleSearchChange = useCallback(e => {
    setSearchQuery(e.target.value)
  }, [])

  const table = [
    { name: 'Name', key: 'full_name' },
    { name: 'Email', key: 'email' },
    { name: 'Phone', key: 'phone' },
    { name: 'Role', key: 'role' },
    { name: 'Created At', key: 'created_at' },
    { name: 'Updated At', key: 'updated_at' },
    { name: '', key: 'id', action: show },
    { name: '', key: 'id', action: edit },
    { name: '', key: 'id', action: destroy }
  ]

  return (
    <>
      <Card title="List of users" action={<NewUserBtn />}>
        <div className="mb-4">
          <label htmlFor="search" className="block text-sm/6 font-medium text-gray-900 mb-2">
            Search by email
          </label>
          <input
            type="text"
            id="search"
            name="search"
            placeholder="Enter email to search..."
            className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-sky-600 sm:text-sm/6"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          {loading ? (
            <p className="mt-1 text-sm text-gray-500">Searching...</p>
          ) : null}
        </div>
        <Table table={table} data={userDecorator(data || [])} />
      </Card>
      <Outlet />
    </>
  )
}

export default Users
