import moneyIcon from "/images/icon-dollar.svg";

export const BillInput = (props) => {
  const { setBill, bill } = props;

  const handleBillAmountChange = (event) => {
    const billValue = event.target.value;
    setBill(billValue);
  };
  return (
    <div>
      <h2 className="text-neutral-grey-500 font-semibold">Bill</h2>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2">
          <img src={moneyIcon} alt="currency icon in USD" />
        </span>
        <input
          type="text"
          value={bill}
          placeholder="$0.00"
          onChange={handleBillAmountChange}
          className="bg-neutral-50 w-[100%] pr-4 py-2 focus:outline-solid outline-primary-green-400 rounded-md font-bold text-2xl text-right text-primary-green-900"
        />
      </div>
    </div>
  );
};
