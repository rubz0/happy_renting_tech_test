import { useFormik } from 'formik'
import { useLoaderData } from 'react-router-dom'
import * as Yup from 'yup'
import { updateProject } from '@actions/projectActions'
import { Drawer } from '@components'
import ProjectForm from './projectForm'

const validationSchema = Yup.object({
  title: Yup.string()
    .required('Title is required')
    .min(3, 'Title must be at least 3 characters'),
  description: Yup.string()
    .required('Description is required')
    .min(10, 'Description must be at least 10 characters'),
  user_id: Yup.number()
    .required('User is required')
    .integer('User ID must be an integer')
    .positive('User ID must be positive')
})

const EditProject = () => {
  const data = useLoaderData()

  const formik = onClose => useFormik({
    initialValues: {
      title: data.title || '',
      description: data.description || '',
      user_id: data.user_id || ''
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await updateProject(data.id, values)
        onClose()
      } catch (error) {
        console.error('Error updating project:', error)
      } finally {
        setSubmitting(false)
      }
    }
  })

  return (
    <Drawer title={`Edit ${data.title}`} reload>
      {onClose => <ProjectForm formik={formik(onClose)} />}
    </Drawer>
  )
}

export default EditProject

