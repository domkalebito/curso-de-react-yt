function Button(props) {
  return (
    <button
      onClick={props.onClick}
      className="bg-slate-500 text-neutral-200 p-2 rounded-md hover:bg-slate-400 hover:text-neutral-600 transition-all"
    >
      {props.children}
    </button>
  )
}

export default Button