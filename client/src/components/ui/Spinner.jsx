const Spinner = ({ size = "h-5 w-5", label = "Loading" }) => {
  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-block ${size} animate-spin rounded-full border-2 border-current border-t-transparent text-current`}
    />
  );
};

export default Spinner;