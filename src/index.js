import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { HashRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { Provider } from "react-redux";
import { myRedux } from "./app/StoreData";
import { Auth0Provider } from "@auth0/auth0-react";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // 37OzlgZ23cFgATg7j6Y2yx8O-bho-1ZYwS98fjA-Rby_2Zm1Opsu5ihLm5v96bNa = secrete
  // <Auth0Provider
  //   domain="dev-ddd4t3jxqolf8b27.us.auth0.com"
  //   clientId="jYc4b9SZaKec9bQTa6VRTSYn9RrZEmyX"
  //   authorizationParams={{
  //     redirect_uri: window.location.origin,
  //   }}
  // >
    <React.StrictMode>
      <Provider store={myRedux}>
        <HashRouter>
          <App />
        </HashRouter>
      </Provider>
    </React.StrictMode>
  // </Auth0Provider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
