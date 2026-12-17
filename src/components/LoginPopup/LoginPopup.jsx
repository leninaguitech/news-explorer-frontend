import { useEffect } from 'react';
import PopupWithForm from '../PopupWithForm/PopupWithForm';
import FormField from '../FormField/FormField';
import useFormWithValidation from '../../hooks/useFormWithValidation';

const INITIAL_VALUES = { email: '', password: '' };

function LoginPopup({ isOpen, isSubmitting, serverError, onClose, onSubmit, onSwitch }) {
  const { values, errors, isValid, handleChange, resetForm } =
    useFormWithValidation(INITIAL_VALUES);

  // Cada vez que se abre la ventana, el formulario empieza vacío.
  useEffect(() => {
    if (isOpen) {
      resetForm();
    }
  }, [isOpen, resetForm]);

  const handleSubmit = (evt) => {
    evt.preventDefault();
    onSubmit(values);
  };

  return (
    <PopupWithForm
      name="login"
      title="Iniciar sesión"
      submitText="Iniciar sesión"
      switchText="inscribirse"
      isOpen={isOpen}
      isValid={isValid}
      isSubmitting={isSubmitting}
      serverError={serverError}
      onClose={onClose}
      onSubmit={handleSubmit}
      onSwitch={onSwitch}
    >
      <FormField
        label="Correo electrónico"
        type="email"
        name="email"
        placeholder="Introduce tu correo electrónico"
        value={values.email}
        error={errors.email}
        onChange={handleChange}
      />
      <FormField
        label="Contraseña"
        type="password"
        name="password"
        placeholder="Introduce tu contraseña"
        minLength={8}
        value={values.password}
        error={errors.password}
        onChange={handleChange}
      />
    </PopupWithForm>
  );
}

export default LoginPopup;
