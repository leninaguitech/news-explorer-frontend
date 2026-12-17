import '../PopupWithForm/PopupWithForm.css';
import Popup from '../Popup/Popup';

function SuccessPopup({ isOpen, onClose, onSignInClick }) {
  return (
    <Popup isOpen={isOpen} onClose={onClose}>
      <h2 className="popup-form__title">¡El registro se ha completado con éxito!</h2>
      <button type="button" className="popup-form__link" onClick={onSignInClick}>
        Iniciar sesión
      </button>
    </Popup>
  );
}

export default SuccessPopup;
