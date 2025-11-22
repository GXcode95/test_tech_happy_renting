import PropTypes from 'prop-types'
import { Form, Input, Select } from '@components'

const ProjectForm = ({ formik, users }) => (
  <Form onSubmit={formik.handleSubmit}>
    <Input formik={formik} field="title" placeholder="Title" />
    <Input formik={formik} field="description" placeholder="Description..." />
    <Select formik={formik} field="user_email" options={users.map(user => user.email)} />
  </Form>
)

ProjectForm.propTypes = {
  formik: PropTypes.shape({
    handleSubmit: PropTypes.func.isRequired
  }).isRequired,
  users: PropTypes.arrayOf(PropTypes.shape({
    email: PropTypes.string.isRequired,
    map: PropTypes.func.isRequired
  })).isRequired
}

export default ProjectForm
