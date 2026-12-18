import React from 'react'
import { useFormState } from "react-dom";

const SubmitButton = () => {
    const { pending } = useFormState();
  return (
    <button type="submit" disabled={pending}>
        {pending?"loggin in ... ":"login "}
        </button>
  );
};

export default SubmitButton;