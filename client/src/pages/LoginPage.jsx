import { Link, Navigate } from "react-router-dom";
import { useState, useContext } from "react";
import { UserContext } from "../UserContext.jsx";

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [redirect, setRedirect] = useState(false);
    const [loading, setLoading] = useState(false);
    const { setUser } = useContext(UserContext);
    const vite=import.meta.env.VITE_API_URL;

    async function handleLoginSubmit(ev) {
        ev.preventDefault();
        setLoading(true);
        try {
            const response = await fetch(`${vite}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password,
                }),
            });

            if (response.ok) {
                const userData = await response.json();
                setUser(userData);
                setRedirect(true);
            } else {
                const errorData = await response.json();
                alert('Login failed: ' + (errorData.error || 'Please try again later'));
            }
        } catch (e) {
            alert('Login failed: ' + e.message);
        } finally {
            setLoading(false);
        }
    }

    if (redirect) {
        return <Navigate to={'/'} />
    }

    return (
        <div className="mt-4 grow flex items-center justify-around animate-fade-in">
            <div className="mb-32 glass-card p-8 w-full max-w-md animate-fade-in-up relative overflow-hidden">
                {/* Decorative gradient orbs */}
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-primary/20 rounded-full blur-2xl pointer-events-none"></div>
                <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-pink-500/15 rounded-full blur-2xl pointer-events-none"></div>

                <div className="relative z-10">
                    <div className="flex justify-center mb-4">
                        <div className="bg-gradient-to-br from-primary to-pink-500 p-3 rounded-2xl text-white shadow-lg shadow-primary/30">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                            </svg>
                        </div>
                    </div>
                    <h1 className="text-4xl text-center mb-2 font-bold text-gray-100">Welcome Back</h1>
                    <p className="text-center text-gray-400 mb-6">Sign in to continue your journey</p>

                    <form className="flex flex-col gap-4" onSubmit={handleLoginSubmit}>
                        <div>
                            <label className="text-sm text-gray-400 mb-1 block">Email address</label>
                            <input type="email" placeholder="your@email.com" className="w-full" value={email} onChange={ev => setEmail(ev.target.value)} required />
                        </div>
                        <div>
                            <label className="text-sm text-gray-400 mb-1 block">Password</label>
                            <input type="password" placeholder="Enter your password" className="w-full" value={password} onChange={ev => setPassword(ev.target.value)} required />
                        </div>

                        <button
                            disabled={loading}
                            className="bg-gradient-to-r from-primary to-pink-500 p-3 w-full text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/30 mt-2 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2">
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : null}
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                        <div className="text-center py-2 text-gray-400 mt-2">
                            Don't have an account yet?{' '}
                            <Link className="text-pink-500 font-semibold hover:underline" to={'/register'}>Register now</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}