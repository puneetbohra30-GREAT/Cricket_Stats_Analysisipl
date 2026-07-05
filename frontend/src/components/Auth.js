import React, { useState } from "react";
import { login, register } from "../api/apiService";

function Auth() {
  const [form, setForm] = useState({});
  const [isLogin, setIsLogin] = useState(true);

  const submit = async () => {
    let res;

    if (isLogin) {
      res = await login(form);
      localStorage.setItem("token", res.token);
    } else {
      res = await register(form);
    }

    alert("Success");
  };

  return (
    <div>
      <h2>{isLogin ? "Login" : "Register"}</h2>

      <input placeholder="Username" onChange={(e) => setForm({...form, username: e.target.value})}/>
      <input placeholder="Email" onChange={(e) => setForm({...form, email: e.target.value})}/>
      <input placeholder="Password" type="password" onChange={(e) => setForm({...form, password: e.target.value})}/>

      <button onClick={submit}>Submit</button>

      <p onClick={() => setIsLogin(!isLogin)}>
        Switch to {isLogin ? "Register" : "Login"}
      </p>
    </div>
  );
}

export default Auth;