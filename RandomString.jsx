import { useState, useCallback, useEffect } from "react";

export default function RandomString() {
  const [randomString, setRandomString] = useState("");
  const [length, setLength] = useState(100);


  const generateString = useCallback(() => {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setRandomString(result);
  }, [length]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div
        className="card shadow-lg"
        style={{ width: "700px", height: "500px" }}
      >
        <div className="card-body d-flex flex-column">
          <h1
            className="card-title text-center mb-3"
            style={{ color: "var(--title-color)" }}
          >
            🎲 Random String Generator
          </h1>

          
          <div
            className="border rounded p-3 bg-white text-monospace"
            style={{
              flex: 1,
              minHeight: "0px", 
              maxHeight: "300px",
              overflow: "auto", 
              wordBreak: "break-word",
              whiteSpace: "pre-wrap",
              color: "var(--text-color)",
            }}
          >
            {randomString}
          </div>

          
          <div className="d-flex justify-content-center align-items-center gap-2 mt-3">
            <label className="fw-bold">Length:</label>
            <input
              type="number"
              min="1"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="form-control text-center"
              style={{ width: "100px" }}
            />
            <button onClick={generateString} className="btn btn-primary">
              Generate New
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
