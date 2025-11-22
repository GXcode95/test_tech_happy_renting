import { useState, useEffect } from 'react'
import { useFormik } from 'formik'
import { Drawer } from '@components'
import { createProject } from '@actions/projectActions'
import { getUsers } from '@actions/userActions'
import ProjectForm from './projectForm'
import * as yup from 'yup'

const validationSchema = yup.object().shape({
  title: yup.string().required('Title is required'),
  description: yup.string().required('Description is required'),
  user_email: yup.string().email('Invalid email').required('User email is required')
})

const NewProject = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    getUsers().then(data => setUsers(data))
  }, [])

  const formik = onClose => useFormik({
    initialValues: {
      title: '',
      description: '',
      user_email: ''
    },
    validationSchema,
    onSubmit: values => {
      const user = users.find(usr => usr.email === values.user_email)
      createProject({ ...values, user_id: user.id }).then(() => onClose())
    }
  }, [])

  return (
    <Drawer title="Create Project" reload>
      {onClose => <ProjectForm formik={formik(onClose)} users={users} />}
    </Drawer>
  )
}

export default NewProject
