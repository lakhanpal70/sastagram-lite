import React, { useEffect, useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import axios from "axios";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setAuthUser } from "@/redux/authSlice";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const photoTiles = [
  "bg-[#E8542E]",
  "bg-[#D9A441]",
  "bg-[#7F77DD]",
  "bg-[#5DCAA5]",
  "bg-[#F0997B]",
  "bg-[#D4537E]",
];

const Signup = () => {
  const [input, setInput] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const signupHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(`${API_URL}/api/v1/user/register`, input, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
        setInput({ username: "", email: "", password: "" });
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-[#FBF8F3] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-xl border border-[#E0DACB]">

        {/* Brand panel */}
        <div className="hidden md:flex flex-col justify-between bg-[#2E1F47] p-10">
          <div>
            <h1 className="font-serif font-bold text-2xl text-[#FBF8F3] tracking-tight">
              Sastagram
            </h1>
            <p className="text-sm text-[#C9BEDC] mt-2 max-w-[220px] leading-relaxed">
              Photos and videos from people you actually know.
            </p>
          </div>

          <div className="-rotate-3 grid grid-cols-3 gap-1.5 my-8">
            {photoTiles.map((color, i) => (
              <div key={i} className={`w-16 h-16 rounded-md ${color}`} />
            ))}
          </div>

          <p className="text-xs text-[#8C84A8]">12,400+ creators already posting</p>
        </div>

        {/* Form panel */}
        <form
          onSubmit={signupHandler}
          className="bg-[#FBF8F3] flex flex-col justify-center px-8 py-10 sm:px-11"
        >
          <h2 className="font-serif font-semibold text-xl text-[#1A1815] mb-1">
            Create your account
          </h2>
          <p className="text-sm text-[#8C8478] mb-6">
            Join to see photos and videos from your friends
          </p>

          <div className="mb-4">
            <label className="text-xs font-medium text-[#1A1815] mb-1.5 block">
              Username
            </label>
            <Input
              type="text"
              name="username"
              placeholder="yourname"
              className="bg-white border-[#E0DACB] focus-visible:ring-[#E8542E] focus-visible:ring-offset-0"
              value={input.username}
              onChange={changeEventHandler}
            />
          </div>

          <div className="mb-4">
            <label className="text-xs font-medium text-[#1A1815] mb-1.5 block">
              Email
            </label>
            <Input
              type="email"
              name="email"
              placeholder="you@example.com"
              className="bg-white border-[#E0DACB] focus-visible:ring-[#E8542E] focus-visible:ring-offset-0"
              value={input.email}
              onChange={changeEventHandler}
            />
          </div>

          <div className="mb-5">
            <label className="text-xs font-medium text-[#1A1815] mb-1.5 block">
              Password
            </label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                className="bg-white border-[#E0DACB] focus-visible:ring-[#E8542E] focus-visible:ring-offset-0 pr-10"
                value={input.password}
                onChange={changeEventHandler}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C8478]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {loading ? (
            <Button disabled className="bg-[#E8542E] hover:bg-[#E8542E] text-[#FBF8F3]">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please wait
            </Button>
          ) : (
            <Button
              type="submit"
              className="bg-[#E8542E] hover:bg-[#cf4825] text-[#FBF8F3]"
            >
              Signup
            </Button>
          )}

          <span className="text-center text-sm text-[#8C8478] mt-5">
            Already have an account?{" "}
            <Link to="/login" className="text-[#E8542E] font-medium">
              Login
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
};

export default Signup;