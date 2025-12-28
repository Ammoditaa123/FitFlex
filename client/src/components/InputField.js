import React from 'react';
import { Field, ErrorMessage } from 'formik';

function InputField({ name, type = 'text', placeholder }) {
  return (
    <div style={{ marginBottom: '15px' }}>
      <Field name={name} type={type} placeholder={placeholder} style={{ padding: '8px', width: '100%' }} />
      <ErrorMessage name={name} component="div" style={{ color: 'red', fontSize: '12px' }} />
    </div>
  );
}

export default InputField;
