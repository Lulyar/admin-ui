function CheckBox(props) {
  const { label, name, id = name, ...rest } = props;
  return (
    <div>
      <input
        type="checkbox"
        className="text-sm accent-primary mb-3"
        name={name}
        id={id}
        {...rest}
      />
      <label htmlFor={id} className="text-sm text-gray-01 ml-6">
        {label}
      </label>
    </div>
  );
}

export default CheckBox;
