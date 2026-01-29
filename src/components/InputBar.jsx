import "./input.css";
import { FaLocationArrow } from "react-icons/fa";

export default function InputBar({ value, setValue, send, loading }) {
  return (
    <div className="input-wrapper">
      {" "}
      {/* no more conditional class here */}
      <div className="input-bar">
        <input
          placeholder="Message MPR Chat…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !loading && send()}
          disabled={loading}
        />
        <button onClick={send} disabled={loading}>
          <FaLocationArrow />
        </button>
      </div>
    </div>
  );
}
