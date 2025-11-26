import { useCallback, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { humanizeString } from '@helpers'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { getUsers } from '@actions/userActions'

const UserSelect = ({ formik, field }) => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getUsers()
      .then(data => {
        setUsers(data)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [])

  const onChange = useCallback(({ target }) => {
    const value = target.value === '' ? '' : parseInt(target.value, 10)
    formik.setFieldValue(field, value)
  }, [field, formik])

  const hasError = formik.touched?.[field] && formik.errors?.[field]
  const baseSearchInputClasses =
    'col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 ' +
    'text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 ' +
    'focus:outline-2 focus:-outline-offset-2 focus:outline-sky-600 sm:text-sm/6 disabled:bg-gray-100'
  const errorClasses = hasError ? 'outline-red-600 focus:outline-red-600' : ''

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
          disabled={loading}
          className={`${baseSearchInputClasses} ${errorClasses}`}
          onChange={onChange}
          onBlur={formik.handleBlur}
        >
          <option value="">Select a user</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>
              {user.full_name || `${user.first_name} ${user.last_name}`}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4" />
      </div>
      {hasError ? <p className="mt-1 text-sm text-red-600">{formik.errors[field]}</p> : null}
    </div>
  )
}

UserSelect.propTypes = {
  field: PropTypes.string.isRequired,
  formik: PropTypes.shape({
    setFieldValue: PropTypes.func.isRequired,
    handleBlur: PropTypes.func.isRequired,
    values: PropTypes.shape({}).isRequired,
    touched: PropTypes.shape({}),
    errors: PropTypes.shape({})
  }).isRequired
}

export default UserSelect
