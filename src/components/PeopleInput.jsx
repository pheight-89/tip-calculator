import peopleIcon from "/images/icon-person.svg";

export const PeopleInput = (props) => {
  const { setPeople, people } = props;

  const handlePeopleChange = (event) => {
    const peopleValue = event.target.value;
    setPeople(peopleValue);
  };

  const isInvalid = Number(people) <= 0 && people !== "";

  const inputErrorClass = isInvalid
    ? "outline-red-400"
    : "outline-primary-green-400";

  return (
    <div>
      <div className="flex justify-between">
        <h2 className="text-neutral-grey-500 font-semibold">
          Number of People
        </h2>
        <p className={`font-semibold ${isInvalid ? "text-red-400" : "hidden"}`}>
          Can't be zero
        </p>
      </div>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2">
          <img src={peopleIcon} alt="icon that shows a human bust" />
        </span>
        <input
          type="text"
          value={people}
          placeholder="0"
          onChange={handlePeopleChange}
          className={`bg-neutral-50 w-full pr-4 py-2 pl-10 focus:outline-solid rounded-md font-bold text-2xl text-right text-primary-green-900 ${inputErrorClass}`}
        />
      </div>
    </div>
  );
};
