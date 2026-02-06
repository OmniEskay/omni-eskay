export default function Button({
  children,
  variant = "primary",
  type = "button",
  disabled = false,
  className = "",
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full font-medium " +
    "transition focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 " +
    "focus:ring-offset-space disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-primary text-white hover:bg-green-900 shadow-lg px-6 py-3",
    outline:
      "border border-gold text-gold hover:bg-gold hover:text-black px-6 py-3",
    ghost:
      "text-gray-300 hover:text-gold px-4 py-2"
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
