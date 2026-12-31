function Loader({ message = "Loading..." }) {
  return (
    <div className="loader-box" role="status" aria-live="polite">
      <div className="spinner" />
      <span>{message}</span>
    </div>
  );
}

export default Loader;
