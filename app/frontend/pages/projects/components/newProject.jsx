import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Drawer } from '@components'
import { createProject } from '@actions/projectActions'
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

const NewProject = () => {
  const formik = onClose => useFormik({
    initialValues: {
      title: '',
      description: '',
      user_id: ''
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await createProject(values)
        onClose()
      } catch (error) {
        console.error('Error creating project:', error)
      } finally {
        setSubmitting(false)
      }
    }
  })

  return (
    <Drawer title="Create Project" reload>
      {onClose => <ProjectForm formik={formik(onClose)} />}
    </Drawer>
  )
}

export default NewProject

