export const TipPercentageButton = (props) => {
  const { percentage, click, activeTip } = props;
  const activeButtonClass =
    percentage === activeTip ? "bg-primary-green-400" : "bg-primary-green-900";

  return (
    <div>
      <button
        className={`${activeButtonClass} px-6 py-4 w-[8rem] rounded-md text-2xl font-bold hover:bg-primary-green-100 text-neutral-white hover:text-primary-green-900`}
        onClick={() => click(percentage)}
      >
        {percentage}%
      </button>
    </div>
  );
};
