import React, { useState, useEffect } from "react";

const App = () => {
  const [pin, setPin] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      if (/^[0-9]{6}$/.test(pin)) {
        try {
          const res = await fetch(
            `https://api.postalpincode.in/pincode/${pin}`
          );
          const data = await res.json();
          if (data[0].Status === "Success") {
            setSuggestions(data[0].PostOffice);
            setError("");
          } else {
            setSuggestions([]);
            setError("No records found.");
          }
        } catch {
          setError("Failed to fetch data.");
          setSuggestions([]);
        }
      } else {
        setSuggestions([]);
        setError("");
      }
    };

    fetchData();
  }, [pin]);

  const handleSelect = (office) => {
    setSelected(office);
    setPin("");

    setSuggestions([]); // Hide suggestions
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start p-6">
      <div className="w-full max-w-md relative">
        <h2 className="text-2xl font-bold mb-4">Search City by PIN Code</h2>

        <input
          type="text"
          value={pin}
          onChange={(e) => {
            setPin(e.target.value);
            setSelected(null); // reset selection
          }}
          placeholder="Enter 6-digit PIN"
          maxLength={6}
          className="w-full border p-2 rounded"
        />

        {suggestions.length > 0 ? (
          <ul className="absolute w-full z-10 bg-white border rounded shadow mt-1 max-h-60 overflow-y-auto">
            {suggestions.map((item, index) => (
              <li
                key={index}
                onClick={() => handleSelect(item)}
                className="p-2 hover:bg-gray-100 cursor-pointer"
              >
                <div className="font-semibold">{item.Name}</div>
                <div className="text-sm text-gray-600">
                  {item.Block}, {item.District}, {item.State}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-red-600 mt-2">No Detail found</p>
        )}

        {/* {error || !suggestions && <p className="text-red-600 mt-2">{error}</p>} */}

        {selected && (
          <div className="mt-6 p-4 border rounded bg-white shadow">
            <h3 className="text-lg font-bold mb-2">
              Selected postal Office detail:
            </h3>
            <p>
              <strong>Postal Address:</strong> {selected.Name}
            </p>
            <p>
              <strong>Block:</strong> {selected.Block}
            </p>
            <p>
              <strong>District:</strong> {selected.District}
            </p>
            <p>
              <strong>State:</strong> {selected.State}
            </p>
            <p>
              <strong>Pincode:</strong> {selected.Pincode}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
