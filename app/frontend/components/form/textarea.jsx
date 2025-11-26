import { useCallback } from 'react'
import PropTypes from 'prop-types'
import { humanizeString } from '@helpers'

const Textarea = ({ formik, field, placeholder = '', rows = 4 }) => {
  const onChange = useCallback(({ target }) => {
    formik.setFieldValue(field, target.value)
  }, [field, formik])

  const hasError = formik.touched[field] && formik.errors[field]

  return (
    <div className="sm:col-span-4">
      <label htmlFor={field} className="block text-sm/6 font-medium text-gray-900">
        {humanizeString(field)}
      </label>
      <div className="mt-2">
        <textarea
          id={field}
          name={field}
          rows={rows}
          placeholder={placeholder}
          value={formik.values[field] || ''}
          className={`block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-sky-600 sm:text-sm/6 ${hasError ? 'outline-red-600 focus:outline-red-600' : ''}`}
          onChange={onChange}
          onBlur={formik.handleBlur}
        />
        {hasError && (
          <p className="mt-1 text-sm text-red-600">{formik.errors[field]}</p>
        )}
      </div>
    </div>
  )
}

Textarea.propTypes = {
  field: PropTypes.string.isRequired,
  formik: PropTypes.shape({
    setFieldValue: PropTypes.func.isRequired,
    handleBlur: PropTypes.func.isRequired,
    values: PropTypes.shape({}).isRequired,
    touched: PropTypes.shape({}).isRequired,
    errors: PropTypes.shape({}).isRequired
  }).isRequired,
  placeholder: PropTypes.string,
  rows: PropTypes.number
}

export default Textarea

