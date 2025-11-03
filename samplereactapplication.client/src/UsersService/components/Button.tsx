interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { }
export default function Button(props: ButtonProps) {
    return <button {...props} className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700" />;
}
