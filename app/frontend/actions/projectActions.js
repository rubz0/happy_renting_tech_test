import axios from 'axios'
import { toast } from 'react-toastify'
import { headers } from './utils'

const formatParams = data => ({ project: { ...data } })

const getProjects = () => axios.get('/api/web/projects.json', { headers })
  .then(({ data }) => data).catch(() => toast.error('Oops...'))

const getProject = ({ params: { id } }) => axios.get(`/api/web/projects/${id}.json`, { headers })
  .then(({ data }) => data).catch(() => toast.error('Oops...'))

const updateProject = (id, project) => axios.put(`/api/web/projects/${id}.json`, formatParams(project), { headers })
  .then(() => toast.success('Project updated')).catch(() => toast.error('Oops...'))

const createProject = project => axios.post('/api/web/projects.json', formatParams(project), { headers })
  .then(() => toast.success('Project created')).catch(() => toast.error('Oops...'))

const deleteProject = id => axios.delete(`/api/web/projects/${id}.json`, { headers })
  .then(() => toast.success('Project deleted')).catch(() => toast.error('Oops...'))

export { getProjects, getProject, updateProject, createProject, deleteProject }

