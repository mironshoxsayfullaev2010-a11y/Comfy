function Login() {
  return (
    <div className="bg-amber-50">
      <nav className="h-[484px] w-[384px] bg-white container mt-[40px] rounded-[10px] shadow-lg">
        <h1 className="text-center text-3xl font-bold pt-[20px]">Login</h1>
        <form onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="email">Email</label>
          <br />
          <input
            id="email"
            name="email"
            type="email"
            required
            className="border border-gray-300 bg-white rounded-md p-2 h-10 w-[320px]"
          />
          <br /><br />

          <label htmlFor="password">Password</label>
          <br />
          <input
            id="password"
            name="password"
            type="password"
            required
            className="border border-gray-300 bg-white rounded-md p-2 h-10 w-[320px]"
          />

          <button className="btn btn-primary bg-blue-600 text-white rounded-md h-10 uppercase w-[320px] mt-[60px]">
            Login
          </button>
          <button className="btn btn-primary bg-violet-700 text-white rounded-md h-10 uppercase w-[320px] mt-[20px]">
            Guest user
          </button>
        </form>
        <p className="text-[20px] flex justify-center pt-[20px]">Not member yet?</p>
      </nav>
    </div>
  );
}

export default Login;
