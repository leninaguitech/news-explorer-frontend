// Campo reutilizable de los formularios de las ventanas modales.
function FormField({ label, error, ...inputProps }) {
  return (
    <label className="popup-form__label">
      {label}
      <input
        className={`popup-form__input ${error ? 'popup-form__input_type_error' : ''}`}
        required
        {...inputProps}
      />
      <span className="popup-form__error">{error}</span>
    </label>
  );
}

export default FormField;
