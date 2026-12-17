import './PopupWithForm.css';
import Popup from '../Popup/Popup';

function PopupWithForm({
  name,
  title,
  isOpen,
  isValid,
  isSubmitting,
  submitText,
  serverError,
  switchText,
  onSwitch,
  onClose,
  onSubmit,
  children,
}) {
  return (
    <Popup isOpen={isOpen} onClose={onClose}>
      <h2 className="popup-form__title">{title}</h2>
      <form className="popup-form" name={name} onSubmit={onSubmit} noValidate>
        {children}
        <span className="popup-form__server-error" role="alert">
          {serverError}
        </span>
        <button className="popup-form__submit" type="submit" disabled={!isValid || isSubmitting}>
          {isSubmitting ? 'Enviando...' : submitText}
        </button>
      </form>
      <p className="popup-form__switch">
        o{' '}
        <button type="button" className="popup-form__switch-button" onClick={onSwitch}>
          {switchText}
        </button>
      </p>
    </Popup>
  );
}

export default PopupWithForm;
