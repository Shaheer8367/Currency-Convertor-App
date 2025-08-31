import { useState } from "react";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = currencyInfo ? Object.keys(currencyInfo) : [];

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    if (currencyInfo && currencyInfo[to]) {
      setConvertedAmount(amount * currencyInfo[to]);
    }
  };

  return (
    <div
      className="w-full h-screen flex flex-col justify-center items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/20237836/pexels-photo-20237836.jpeg')",
      }}
    >
      <div className="bg-white/70 p-6 rounded-lg shadow-md w-96 backdrop-blur-md">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Currency Converter
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
        >
          {/* From Currency */}
          <InputBox
            label="From"
            amount={amount}
            currencyOptions={options}
            onCurrencyChange={(curr) => setFrom(curr)}
            selectCurrency={from}
            onAmountChange={(val) => setAmount(val)}
          />

          {/* Swap Button */}
          <div className="flex justify-center my-4">
            <button
              type="button"
              onClick={swap}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg"
            >
              Swap
            </button>
          </div>

          {/* To Currency */}
          <InputBox
            label="To"
            amount={convertedAmount}
            currencyOptions={options}
            onCurrencyChange={(curr) => setTo(curr)}
            selectCurrency={to}
            amountDisable
          />

          {/* Convert Button */}
          <button
            type="submit"
            className="mt-4 w-full px-4 py-2 bg-green-500 text-white rounded-lg"
          >
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
