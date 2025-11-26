import { createBrowserRouter } from 'react-router-dom'
import { Loader, ErrorBoundary } from '@components'
import { Projects, Project, NewProject, EditProject, DeleteProject } from './components'
import { getProjects, getProject } from '@actions/projectActions'

const onShouldRevalidate = ({ currentUrl, nextUrl }) => currentUrl.pathname !== nextUrl.pathname

const router = createBrowserRouter([
  {
    path: '/projects',
    element: <Projects />,
    errorElement: <ErrorBoundary />,
    loader: getProjects,
    HydrateFallback: Loader,
    shouldRevalidate: onShouldRevalidate,
    children: [
      { path: ':id', element: <Project />, loader: getProject },
      { path: 'new', element: <NewProject /> },
      { path: 'edit/:id', element: <EditProject />, loader: getProject },
      { path: 'delete/:id', element: <DeleteProject />, loader: getProject }
    ]
  }
])

export default router

