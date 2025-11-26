import { useCallback, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { humanizeString } from '@helpers'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { getUsers } from '@actions/userActions'
import './userSelect.css'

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

  const hasError = formik.touched && formik.touched[field] && formik.errors && formik.errors[field]

  return (
    <div className="user-select-container">
      <label htmlFor={field} className="user-select-label">
        {humanizeString(field)}
      </label>
      <div className="user-select-wrapper">
        <select
          id={field}
          name={field}
          autoComplete={field}
          value={formik.values[field] || ''}
          disabled={loading}
          className={`user-select ${hasError ? 'error' : ''}`}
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
        <ChevronDownIcon className="user-select-icon" />
      </div>
      {hasError ? (
        <p className="user-select-error">{formik.errors[field]}</p>
      ) : null}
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

