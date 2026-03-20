
interface LabelProps {
    htmlFor?: string;
    children: React.ReactNode;
    className?: string
}

function Label({htmlFor, children, className} : LabelProps) {
  let combinedClass = className ? className : ""
  combinedClass += " mb-1.5 block text-sm font-medium text-gray-700"
  return (
    <label htmlFor={htmlFor} className={combinedClass}>
        {children}
    </label>
  )
}

export default Label