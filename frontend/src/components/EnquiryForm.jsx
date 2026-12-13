import { useState } from 'react'
import { site } from '../data/site'
import { api } from '../lib/api'
import Icon from './Icon'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phonePattern = /^[+()\d\s-]{7,20}$/

/**
 * Accessible enquiry and registration form.
 *
 * Valid submissions are sent to the DevTech API (backend/): registrations to
 * /registrations, everything else to /enquiries. Every message is stored in
 * MySQL and appears in the admin area. If the API cannot be reached, the form
 * shows the error and offers the pre-filled email fallback.
 */
export default function EnquiryForm({
  formName = 'enquiry',
  mode = 'enquiry',
  formType = 'general',
  fields,
  subject,
  initialValues = {},
  submitLabel = 'Send Message',
  successTitle = 'Thank you — your message has been received.',
  successText = 'We have your details and will reply as soon as we can.',
}) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [serverMessage, setServerMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [mailto, setMailto] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current))
    if (status === 'error') setStatus('idle')
  }

  function validate() {
    const nextErrors = {}
    fields.forEach((field) => {
      const value = (values[field.name] || '').trim()
      if (field.required && !value) {
        nextErrors[field.name] = 'This field is required.'
        return
      }
      if (value && field.type === 'email' && !emailPattern.test(value)) {
        nextErrors[field.name] = 'Enter a valid email address.'
      }
      if (value && field.type === 'tel' && !phonePattern.test(value)) {
        nextErrors[field.name] = 'Enter a valid phone number.'
      }
    })
    return nextErrors
  }

  function emailFallback() {
    const body = fields
      .map((field) => `${field.label}: ${(values[field.name] || '').trim() || '—'}`)
      .join('\n')
    return `mailto:${site.email}?subject=${encodeURIComponent(
      `${subject} — ${(values[fields[0].name] || '').trim()}`,
    )}&body=${encodeURIComponent(`${body}\n\nSent from the DevTech website.`)}`
  }

  function payload() {
    const value = (name) => (values[name] || '').trim()
    if (mode === 'registration') {
      return {
        fullName: value('fullName'),
        email: value('email'),
        phone: value('phone'),
        programme: value('programme'),
        ageGroup: value('ageGroup') || null,
        school: value('school') || null,
        message: value('message') || null,
      }
    }
    return {
      formType,
      name: value('fullName') || value('contactName'),
      email: value('email'),
      phone: value('phone') || null,
      organisation: value('organisation') || null,
      service: value('subject') || value('interest') || null,
      message: value('message'),
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (status === 'sending' || status === 'sent') return

    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const firstField = fields.find((field) => nextErrors[field.name])
      document.getElementById(`${formName}-${firstField.name}`)?.focus()
      return
    }

    setStatus('sending')
    setErrorMessage('')
    try {
      const data = await api(mode === 'registration' ? '/registrations' : '/enquiries', {
        method: 'POST',
        body: payload(),
        auth: false,
      })
      setServerMessage(data.message || successText)
      setStatus('sent')
    } catch (caught) {
      setMailto(emailFallback())
      setErrorMessage(caught.message || 'Your message could not be sent. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <span className="form-success-icon" aria-hidden="true">
          <Icon name="mail" size={24} />
        </span>
        <h3>{successTitle}</h3>
        <p>{serverMessage}</p>
        <p className="form-success-mail">
          Need to add something? Email us at <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <div className="form-success-actions">
          <button
            type="button"
            className="button button-ghost"
            onClick={() => {
              setStatus('idle')
              setValues(initialValues)
            }}
          >
            Send another message
          </button>
        </div>
      </div>
    )
  }

  const sending = status === 'sending'

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        {fields.map((field) => {
          const id = `${formName}-${field.name}`
          const error = errors[field.name]
          return (
            <div className={`field ${field.wide ? 'field-wide' : ''}`} key={field.name}>
              <label htmlFor={id}>
                {field.label}
                {field.required ? <span className="required"> *</span> : <span className="optional"> (optional)</span>}
              </label>

              {field.type === 'select' ? (
                <select
                  id={id}
                  name={field.name}
                  value={values[field.name] || ''}
                  onChange={handleChange}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${id}-error` : undefined}
                >
                  <option value="">Please select…</option>
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : field.type === 'textarea' ? (
                <textarea
                  id={id}
                  name={field.name}
                  rows={field.rows || 5}
                  value={values[field.name] || ''}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${id}-error` : undefined}
                />
              ) : (
                <input
                  id={id}
                  name={field.name}
                  type={field.type || 'text'}
                  value={values[field.name] || ''}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${id}-error` : undefined}
                />
              )}

              {error && (
                <p className="field-error" id={`${id}-error`}>
                  {error}
                </p>
              )}
            </div>
          )
        })}
      </div>

      {status === 'error' && (
        <div className="form-alert" role="alert">
          <p>{errorMessage}</p>
          {mailto && (
            <a href={mailto}>Send these details by email instead</a>
          )}
        </div>
      )}

      <div className="form-footer">
        <button type="submit" className="button button-primary" disabled={sending}>
          {sending ? 'Sending…' : submitLabel}
        </button>
        <p className="form-note">
          Your details are stored securely and sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
          We only use them to respond to this message.
        </p>
      </div>
    </form>
  )
}
