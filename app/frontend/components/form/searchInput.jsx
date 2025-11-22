import { useCallback } from 'react'
import PropTypes from 'prop-types'

const SearchInput = ({ formik, field, placeholder = '' }) => {
  const onChange = useCallback(({ target }) => {
    formik.setFieldValue(field, target.value)
  }, [field])

  return (
    <input
      type="text"
      id={field}
      name={field}
      placeholder={placeholder}
      value={formik.values[field] || ''}
      className="block w-full rounded-md border-0 py-1.5 pl-10 pr-3 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-sky-600 sm:text-sm/6"
      onChange={onChange}
      onBlur={formik.handleBlur}
    />
  )
}

SearchInput.propTypes = {
  field: PropTypes.string.isRequired,
  formik: PropTypes.shape({
    setFieldValue: PropTypes.func.isRequired,
    values: PropTypes.shape({}).isRequired,
    handleBlur: PropTypes.func
  }).isRequired,
  placeholder: PropTypes.string
}

export default SearchInput
