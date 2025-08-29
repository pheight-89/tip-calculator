export const ResetButton = (props) => {
  const { onReset } = props;
  return (
    <button
      className="py-4 mx-9.5 text-xl text-primary-green-900 font-bold rounded-md bg-primary-green-400 hover:bg-primary-green-100"
      onClick={onReset}
    >
      RESET
    </button>
  );
};
