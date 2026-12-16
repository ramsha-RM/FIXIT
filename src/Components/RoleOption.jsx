function RoleOption({ role, name, image, selected, onChange }) {
  return (
    <label className={`role-option${selected ? ' role-option--selected' : ''}`}>
      <input
        type="radio"
        name="accountType"
        value={role}
        checked={selected}
        onChange={() => onChange(role)}
      />
      <span className="role-option__label">
        <span className="role-option__eyebrow">I'm a</span>
        <span className="role-option__name">{name}</span>
      </span>
      <img className="role-option__image" src={image} alt="" />
    </label>
  )
}

export default RoleOption
