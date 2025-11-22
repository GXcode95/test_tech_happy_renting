import { useState, useEffect } from 'react'
import { useFormik } from 'formik'
import PropTypes from 'prop-types'
import { Input } from '@components'

const UserSearch = ({ onSearch }) => {
  const [debounceSearch, setDebounceSearch] = useState('')
  
  const formik = useFormik({
    initialValues: {
      search: ''
    }
  })
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(formik.values.search)
    }, 250)
    return () => clearTimeout(timer)
  }, [formik.values.search])

  useEffect(() => {
    if (onSearch)
      onSearch(debounceSearch)
  }, [debounceSearch, onSearch])

  return (
    <div className="px-2 py-4">  
      <Input formik={formik} field="search" placeholder="Search by email..." />
    </div>
  )
}

UserSearch.propTypes = {
  onSearch: PropTypes.func.isRequired
}

export default UserSearch