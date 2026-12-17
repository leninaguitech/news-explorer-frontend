import { useEffect } from 'react';
import './Popup.css';

// Ventana modal base: se cierra con la cruz, haciendo clic en la superposición o con Esc.
function Popup({ isOpen, onClose, children }) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    const handleEscape = (evt) => {
      if (evt.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleOverlayClick = (evt) => {
    if (evt.target === evt.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={`popup ${isOpen ? 'popup_opened' : ''}`} onMouseDown={handleOverlayClick}>
      <div className="popup__container" role="dialog" aria-modal="true">
        <button type="button" className="popup__close" aria-label="Cerrar" onClick={onClose} />
        {children}
      </div>
    </div>
  );
}

export default Popup;
