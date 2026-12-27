import { field, muted } from './styles'

// isNew is for choosing a password, which has a minimum length
export default function PasswordField({ label, value, onChange, isNew }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        type="password"
        name="password"
        value={value}
        onChange={onChange}
        autoComplete={isNew ? 'new-password' : 'current-password'}
        minLength={isNew ? 8 : undefined}
        required
        className={field}
      />
      {isNew && <span className={`mt-1 block font-normal ${muted}`}>At least 8 characters</span>}
    </label>
  )
}
