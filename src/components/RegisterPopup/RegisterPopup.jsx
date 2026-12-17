import { useEffect } from 'react';
import PopupWithForm from '../PopupWithForm/PopupWithForm';
import FormField from '../FormField/FormField';
import useFormWithValidation from '../../hooks/useFormWithValidation';

const INITIAL_VALUES = { email: '', password: '', name: '' };

function RegisterPopup({ isOpen, isSubmitting, serverError, onClose, onSubmit, onSwitch }) {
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
      name="register"
      title="Inscribirse"
      submitText="Inscribirse"
      switchText="iniciar sesión"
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
      <FormField
        label="Nombre de usuario"
        type="text"
        name="name"
        placeholder="Introduce tu nombre de usuario"
        minLength={2}
        maxLength={30}
        value={values.name}
        error={errors.name}
        onChange={handleChange}
      />
    </PopupWithForm>
  );
}

export default RegisterPopup;
