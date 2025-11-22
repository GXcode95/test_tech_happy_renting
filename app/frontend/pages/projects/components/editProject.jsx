import { useState, useEffect } from 'react'
import { useFormik } from 'formik'
import { useLoaderData } from 'react-router-dom'
import { updateProject } from '@actions/projectActions'
import { Drawer } from '@components'
import ProjectForm from './projectForm'
import * as yup from 'yup'
import { getUsers } from '@actions/userActions'

const validationSchema = yup.object().shape({
  title: yup.string().required('Title is required'),
  description: yup.string().required('Description is required'),
  user_email: yup.string().email('Invalid email').required('User email is required')
})

const EditProject = () => {
  const data = useLoaderData()
  const [users, setUsers] = useState([])

  useEffect(() => {
    getUsers().then(usersData => setUsers(usersData))
  }, [])

  const formik = onClose => useFormik({
    initialValues: { ...data },
    validationSchema,
    onSubmit: values =>{
      const user = users.find(usr => usr.email === values.user_email)
      updateProject(data.id, { ...values, user_id: user.id }).then(() => onClose())
    }
  })

  return (
    <Drawer title={`Edit ${data.title}`}>
      {onClose => <ProjectForm formik={formik(onClose)} users={users} />}
    </Drawer>
  )
}

export default EditProject
