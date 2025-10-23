const FormField = ({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
  error,
  helperText,
  options,
  rows,
  maxLength,
  pattern,
  disabled = false
}) => {
  const baseInputClasses = "w-full px-4 py-3 border border-[#d9d9d9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3dac5c] placeholder:text-[#b3b3b3] transition-all"
  const errorClasses = error ? "border-red-500 focus:ring-red-500" : ""

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label htmlFor={name} className="text-[#1e1e1e] font-medium leading-[140%] text-sm">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          rows={rows || 5}
          maxLength={maxLength}
          className={`${baseInputClasses} ${errorClasses} resize-vertical min-h-[80px]`}
        />
      ) : type === 'select' ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className={`${baseInputClasses} ${errorClasses} appearance-none bg-white`}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 1rem center',
            backgroundSize: '1rem',
            paddingRight: '2.5rem'
          }}
        >
          <option value="">Select {label?.toLowerCase() || 'option'}</option>
          {options?.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          maxLength={maxLength}
          pattern={pattern}
          className={`${baseInputClasses} ${errorClasses}`}
        />
      )}

      {error && (
        <span className="text-red-500 text-xs mt-1">{error}</span>
      )}
      {helperText && !error && (
        <span className="text-gray-500 text-xs mt-1">{helperText}</span>
      )}
    </div>
  )
}

export default FormField
