const PageTitle = ({ children, className = "", variant = "system" }) => {
  const variantStyles = {
    system: "text-system-light",
    white: "text-white",
    performance: "text-performance-light",
  };

  return (
    <h1
      className={`
            ${variantStyles[variant]}
            font-black
            uppercase
            italic
            tracking-tighter
            text-2xl
            leading-none
            ${className}
        `}
    >
      {children}
    </h1>
  );
};

export default PageTitle;
