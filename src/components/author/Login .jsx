import React, { useState } from "react";

export const Login = ({ error, functionn }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  let formhandler = (e) => {
    e.preventDefault();
    functionn(email, password);
    setEmail('');
    setPassword('');
  };

  return (
    <>
      {/* Background with original dark theme hues */}
      <div className="flex font-sans items-center justify-center h-screen overflow-hidden bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950 text-slate-200 px-4 antialiased">
        
        <div className="w-full max-w-md z-10">
          
          {/* --- The Unique Iconic Border Wrapper --- */}
          <div className="p-[3px] bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 rounded-[24px] shadow-2xl shadow-black/50">
            <div className="p-[10px] bg-gray-900 rounded-[22px]">
              
              {/* Main Card Content */}
              <div className="bg-slate-950/40 backdrop-blur-md rounded-[14px] p-6 sm:p-8">
                
                {/* Header */}
                <div className="text-center mb-5">
                  <h1 className="text-3xl font-bold tracking-tight text-white cursor-default">
                    Log in
                  </h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Enter your credentials to access your account
                  </p>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="mb-4 p-2.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-xs font-medium text-center">
                    Invalid email or password.
                  </div>
                )}

                {/* Form */}
                <form className="space-y-4" onSubmit={formhandler}>
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wider">
                      Email
                    </label>
                    <input
                      className="w-full px-3 py-2.5 bg-gray-900/80 border-[2px] border-gray-800 rounded-lg focus:outline-none focus:border-blue-500 text-slate-200 text-sm placeholder-gray-600 transition-all duration-200"
                      type="email"
                      placeholder="Email"
                      required
                      onChange={(e) => setEmail(e.target.value)}
                      value={email}
                    />
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-xs font-medium text-gray-300 mb-1.5 uppercase tracking-wider">
                      Password
                    </label>
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full px-3 py-2.5 bg-gray-900/80 border-[2px] border-gray-800 rounded-lg focus:outline-none focus:border-blue-500 text-slate-200 text-sm placeholder-gray-600 transition-all duration-200"
                      onChange={(e) => setPassword(e.target.value)}
                      value={password}
                      required
                    />
                  </div>

                  <button
                    className="w-full mt-2 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium rounded-lg text-sm transition-all duration-200 shadow-md"
                    type="submit"
                  >
                    LOG IN
                  </button>
                </form>

                {/* Divider */}
                <div className="relative my-4 flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-800"></div>
                  </div>
                  <span className="relative bg-transparent px-3 text-[10px] font-medium text-slate-500 uppercase tracking-widest">
                    Or continue with
                  </span>
                </div>

                {/* Third Party Auth */}
                <div id="third-party-auth" className="grid grid-cols-3 gap-2">
                  {["Google", "Github", "Facebook"].map((provider, index) => (
                    <a
                      key={index}
                      href={`https://${provider.toLowerCase()}.com`}
                      className="flex justify-center items-center py-2 border border-gray-800 hover:border-gray-700 bg-gray-900/40 hover:bg-gray-900/80 rounded-lg transition-all duration-200"
                    >
                      <img
                        className={`max-w-[18px] max-h-[18px] ${
                          provider === "Github" ? "filter invert opacity-80" : ""
                        }`}
                        src={`https://ucarecdn.com/${
                          {
                            Google: "8f25a2ba-bdcf-4ff1-b596-088f330416ef",
                            Github: "be5b0ffd-85e8-4639-83a6-5162dfa15a16",
                            Facebook: "6f56c0f1-c9c0-4d72-b44d-51a79ff38ea9",
                          }[provider]
                        }/`}
                        alt={provider}
                      />
                    </a>
                  ))}
                </div>

                {/* Demo Credentials Section */}
                <div className="mt-5 pt-4 border-t border-gray-800/80 grid grid-cols-2 gap-3 text-[11px] text-slate-400">
                  <div className="bg-gray-900/30 p-2 rounded-lg border border-gray-800/60">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                      <span className="font-semibold text-slate-200">Admin Panel</span>
                    </div>
                    <p className="text-slate-400 truncate select-all">admin@gmail.com</p>
                    <p className="text-slate-500">Pass: <span className="text-slate-400 font-mono">123</span></p>
                  </div>

                  <div className="bg-gray-900/30 p-2 rounded-lg border border-gray-800/60">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                      <span className="font-semibold text-slate-200">Employee</span>
                    </div>
                    <p className="text-slate-400 truncate select-all">employee1@gmail.com</p>
                    <p className="text-slate-500">Pass: <span className="text-slate-400 font-mono">123</span></p>
                  </div>
                </div>

              </div>
            </div>
          </div>
          {/* ------------------------------------- */}

        </div>
      </div>
    </>
  );
};
