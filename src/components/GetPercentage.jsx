import { CustomTip } from "./CustomTIp";
import { TipPercentageButton } from "./TipPercentageButton";

export const GetPercentage = (props) => {
  const { setPercentage, percentageTip, valueOfCustom, setValueOfCustom } =
    props;

  const handleCustomChange = (event) => {
    const inputValue = Number(event.target.value);
    setPercentage(inputValue);
    setValueOfCustom(event.target.value);
  };

  const handlePresetClick = (percentage) => {
    setPercentage(percentage);
    setValueOfCustom("");
  };

  return (
    <section>
      <h2 className="text-neutral-grey-500 font-semibold">Select tip %</h2>
      <div className="grid grid-cols-3 gap-4 mt-2">
        <TipPercentageButton
          percentage={5}
          click={handlePresetClick}
          activeTip={percentageTip}
        />
        <TipPercentageButton
          percentage={10}
          click={handlePresetClick}
          activeTip={percentageTip}
        />
        <TipPercentageButton
          percentage={15}
          click={handlePresetClick}
          activeTip={percentageTip}
        />
        <TipPercentageButton
          percentage={25}
          click={handlePresetClick}
          activeTip={percentageTip}
        />
        <TipPercentageButton
          percentage={50}
          click={handlePresetClick}
          activeTip={percentageTip}
        />
        <CustomTip customValue={valueOfCustom} change={handleCustomChange} />
      </div>
    </section>
  );
};
