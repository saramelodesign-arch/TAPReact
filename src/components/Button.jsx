import './Button.css';

export default function Button({ onClick, className = '', children, type = 'button' }) {
  return (
    <button type={type} onClick={onClick} className={`rose ${className}`.trim()}>
      {children}
    </button>
  );
}
