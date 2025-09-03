function Input(props) {
  return (
    <input
      className="border border-slate-300 outline-slate-400 rounded-md px-2 py-1 capitalize"
      type={props.type}
      placeholder={props.placeholder}
      value={props.title}
      onChange={props.onChange}
    />
  )
}

export default Input