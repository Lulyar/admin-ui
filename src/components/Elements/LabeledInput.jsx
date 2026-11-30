import React from "react";
import Input from "./Input";

function LabeledInput(props) {
  const { label, name, id = name, ...rest } = props;

  return (
    <div className="mb-6">
      <label htmlFor={id} className="block text-sm mb-2">
        {label}
      </label>
      <Input id={id} name={name} {...rest} />
    </div>
  );
}

export default LabeledInput;
