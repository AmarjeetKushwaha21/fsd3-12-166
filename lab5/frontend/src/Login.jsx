const Login=({setLogin})=>{
    const handleLogin=()=>{
        setLogin(true);
    }
  return (
    <div>
      <h2>Login Form</h2>
      <input type="text" placeholder="Enter Username" />
      <BR></BR>
      <input type="password" placeholder="Enter Password" />
      <BR></BR>
      <button onClick={handleLogin}>Login</button>

      </div>
  );
}

export default Login;