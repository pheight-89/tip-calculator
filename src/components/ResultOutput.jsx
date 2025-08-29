export const ResultOutput = (props) => {
  const { tipPerson, totalPerson } = props;
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-around items-center">
        <div>
          <p className="text-neutral-white font-semibold">Tip Amount</p>
          <p className="text-neutral-grey-500"> / person</p>
        </div>
        <p className="text-4xl text-primary-green-400 font-bold">
          ${tipPerson.toFixed(2)}
        </p>
      </div>
      <div className="flex justify-around items-center">
        <div>
          <p className="text-neutral-white font-semibold">Total Amount</p>
          <p className="text-neutral-grey-500">/ person:</p>
        </div>
        <p className="text-4xl text-primary-green-400 font-bold">
          $
          {totalPerson !== Number.NaN && totalPerson !== Infinity
            ? totalPerson.toFixed(2)
            : 0.0}
        </p>
      </div>
    </div>
  );
};
