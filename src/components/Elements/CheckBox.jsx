import React from "react";

function CheckBox(props) {
  const { label, name } = props;
  return (
    <div>
      <input
        type="checkbox"
        className="text-sm accent-primary mb-3"
        name={name}
        id={name}
      />
      <label htmlFor={name} className="text-sm text-gray-01 ml-6">
        {label}
      </label>
    </div>
  );
}

export default CheckBox;
