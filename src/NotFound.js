import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div>
      <Link style={{ margin: "40px" }} className="back-button" to="/">
        ⬅ На головну{" "}
      </Link>
      <h2>Сторінка недоступна..</h2>
    </div>
  );
}
