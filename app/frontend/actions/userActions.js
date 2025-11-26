import axios from 'axios'
import { toast } from 'react-toastify'
import { headers } from './utils'

const formatParams = data => ({ user: { ...data } })

const getUsers = (searchQuery = '') => {
  // Handle React Router loader call (loader passes an object)
  if (searchQuery && typeof searchQuery === 'object' && !Array.isArray(searchQuery)) {
    // Called as loader, just fetch all users
    return axios.get('/api/web/users.json', { headers })
      .then(({ data }) => data).catch(() => toast.error('Oops...'))
  }

  // Handle direct call with search query (string)
  const trimmedQuery = searchQuery && typeof searchQuery === 'string' ? searchQuery.trim() : ''
  const url = trimmedQuery
    ? `/api/web/users.json?q=${encodeURIComponent(trimmedQuery)}`
    : '/api/web/users.json'
  return axios.get(url, { headers })
    .then(({ data }) => data).catch(() => toast.error('Oops...'))
}

const getUser = ({ params: { id } }) => axios.get(`/api/web/users/${id}.json`, { headers } )
  .then(({ data }) => data).catch(() => toast.error('Oops...'))

const updtateUser = (id, user) => axios.put(`/api/web/users/${id}.json`, formatParams(user), { headers } )
  .then(() => toast.success('User updated')).catch(() => toast.error('Oops...'))

const createUser = user => axios.post('/api/web/users.json', formatParams(user), { headers } )
  .then(() => toast.success('User created')).catch(() => toast.error('Oops...'))

const deleteUser = id => axios.delete(`/api/web/users/${id}.json`, { headers } )
  .then(() => toast.success('User deleted')).catch(() => toast.error('Oops...'))

export { getUsers, getUser, updtateUser, createUser, deleteUser }
