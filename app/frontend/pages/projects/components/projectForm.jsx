import PropTypes from 'prop-types'
import { Form, Input, Textarea } from '@components'
import UserSelect from './userSelect'

const ProjectForm = ({ formik }) => (
  <Form onSubmit={formik.handleSubmit}>
    <Input formik={formik} field="title" placeholder="My amazing project" />
    <Textarea formik={formik} field="description" placeholder="Description of the project" rows={6} />
    <UserSelect formik={formik} field="user_id" />
  </Form>
)

ProjectForm.propTypes = {
  formik: PropTypes.shape({
    handleSubmit: PropTypes.func.isRequired
  }).isRequired
}

export default ProjectForm

