import { useState, useEffect } from "react";
import { BillInput } from "./components/BillInput";
import { GetPercentage } from "./components/GetPercentage";
import { ResetButton } from "./components/ResetButton";
import { PeopleInput } from "./components/PeopleInput";
import { ResultOutput } from "./components/ResultOutput";
import logo from "/images/logo.svg";

function TippingCalculator() {
  const [billAmount, setBillAmount] = useState("");
  const [tipPercentage, setTipPercentage] = useState(0);
  const [customValue, setCustomValue] = useState("");
  const [peopleAmount, setPeople] = useState("");
  const [isCalculated, setIsCalculated] = useState(false);
  const [tipPerPerson, setTipPerPerson] = useState(0);
  const [totalPerPerson, setTotalPerPerson] = useState(0);

  useEffect(() => {
    if (isCalculated) {
      const tipAmount = Number(billAmount) * (Number(tipPercentage) / 100);
      const totalAmount = Number(billAmount) + Number(tipAmount);
      const validPartyAmount = peopleAmount > 0 ? peopleAmount : 1;

      setTipPerPerson(Number((tipAmount / validPartyAmount).toFixed(2)));
      setTotalPerPerson(Number((totalAmount / validPartyAmount).toFixed(2)));

      setIsCalculated(false);
    }
  }, [isCalculated, billAmount, tipPercentage, peopleAmount]);

  const handleReset = () => {
    setBillAmount("");
    setTipPercentage(0);
    setCustomValue("");
    setPeople("");
    setIsCalculated(false);
    setTipPerPerson(0);
    setTotalPerPerson(0);
  };

  const handleSetPercentage = (percentage) => {
    setTipPercentage(percentage);
    setIsCalculated(true);
  };

  return (
    <div>
      <img src={logo} alt="tipping calculator logo" className="mx-auto mb-12" />
      <div className="bg-neutral-white p-8 font-main rounded-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="grid gap-4">
            <BillInput setBill={setBillAmount} bill={billAmount} />
            <GetPercentage
              percentageTip={tipPercentage}
              setPercentage={handleSetPercentage}
              valueOfCustom={customValue}
              setValueOfCustom={setCustomValue}
            />
            <PeopleInput setPeople={setPeople} people={peopleAmount} />
          </div>
          <div className="bg-primary-green-900 rounded-2xl h-[23rem] flex flex-col justify-around">
            <ResultOutput
              tipPerson={tipPerPerson}
              totalPerson={totalPerPerson}
            />
            <ResetButton onReset={handleReset} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TippingCalculator;
