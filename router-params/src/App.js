import React from "react";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  useParams
} from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  return (
    <Router>
      <div className="app-box">
        <h2>TV APPS</h2>

        <div className="logo-row">
          <Link to="/netflix" className="logo-box">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg"
              alt="Netflix"
            />
          </Link>

          <Link to="/hbomax" className="logo-box">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg"
              alt="HBO Max"
            />
          </Link>

          <Link to="/hulu" className="logo-box">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/03/Hulu_logo_%282014%29.svg"
              alt="Hulu"
            />
          </Link>

          <Link to="/primevideo" className="logo-box">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png"
              alt="Prime Video"
            />
          </Link>
        </div>

        <Switch>
          <Route path="/:id">
            <Child />
          </Route>
        </Switch>
      </div>
    </Router>
  );
}

function Child() {
  const { id } = useParams();

  const appName =
    id === "hbomax"
      ? "HBO Max"
      : id === "primevideo"
      ? "Prime Video"
      : id.charAt(0).toUpperCase() + id.slice(1);

  return (
    <div>
      <h3>
        You Selected: <span>{appName}</span>
      </h3>
    </div>
  );
}