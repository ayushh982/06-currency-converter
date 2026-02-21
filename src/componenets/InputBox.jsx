import React, { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId();

  return (
    <div
      className={`
        w-full
        bg-white/80
        p-4
        rounded-xl
        shadow-md
        flex
        flex-col
        md:flex-row
        gap-4
        ${className}
      `}
    >
      {/* LEFT - AMOUNT */}
      <div className="w-full md:w-1/2">
        <label
          htmlFor={amountInputId}
          className="text-gray-800 font-medium mb-2 block"
        >
          {label}
        </label>

        <input
          id={amountInputId}
          className="w-full bg-white text-black text-lg py-2 px-3 rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500"
          type="number"
          placeholder="Enter amount"
          disabled={amountDisable}
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        />
      </div>

      {/* RIGHT - CURRENCY */}
      <div className="w-full md:w-1/2">
        <label className="text-gray-800 font-medium mb-2 block">
          Currency
        </label>

        <select
          className="w-full bg-white text-black text-lg py-2 px-3 rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500"
          value={selectCurrency}
          onChange={(e) =>
            onCurrencyChange && onCurrencyChange(e.target.value)
          }
          disabled={currencyDisable}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;