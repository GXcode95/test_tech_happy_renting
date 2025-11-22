import PropTypes from 'prop-types'
import { humanizeString } from '@helpers'
import { ChevronDownIcon } from '@heroicons/react/20/solid'

const Select = ({ formik, field, options }) => {
  const onChange = formik.handleChange

  return (
    <div className="sm:col-span-4">
      <label htmlFor={field} className="block text-sm/6 font-medium text-gray-900">
        {humanizeString(field)}
      </label>
      <div className="mt-2 grid grid-cols-1">
        <select
          id={field}
          name={field}
          autoComplete={field}
          value={formik.values[field] || ''}
          className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-sky-600 sm:text-sm/6"
          onChange={onChange}
        >
          <option value="" disabled> </option>
          {options.map(option => <option key={option}>{option}</option>)}
        </select>
        <ChevronDownIcon
          className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
        />
      </div>
      {formik.touched?.[field] && formik.errors?.[field] ? <p className="mt-1 text-sm text-red-600">{formik.errors[field]}</p> : null}
    </div>
  )
}
Select.propTypes = {
  field: PropTypes.string.isRequired,
  formik: PropTypes.shape({
    setFieldValue: PropTypes.func.isRequired,
    values: PropTypes.shape({}).isRequired,
    handleChange: PropTypes.func.isRequired,
    touched: PropTypes.shape({}).isRequired,
    errors: PropTypes.shape({}).isRequired
  }).isRequired,
  options: PropTypes.arrayOf(PropTypes.string).isRequired
}

export default Select
