import React, { useState } from 'react';
import { useAuth } from '../auth/useAuth';

const Login: React.FC = () => {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(email, password);
        } catch (err) {
            setError('Invalid credentials. Please try again.');
        }
    };

    return (
        <div className="centerPage">
            <div className="card" style={{ width: 'min(520px, 100%)' }}>
                <div className="cardHeader">
                    <h2 className="cardTitle">Sign In</h2>
                    <span className="pill">Demo</span>
                </div>

                <div className="cardBody">
                    <div className="pageHeader" style={{ marginTop: 0 }}>
                        <div>
                            <h1 className="pageTitle" style={{ fontSize: 22 }}>Welcome back</h1>
                            <p className="pageSubtitle">Use any email/password (placeholder auth).</p>
                        </div>
                    </div>

                    {error && <div className="error" style={{ marginBottom: 12 }}>{error}</div>}

                    <form className="form" onSubmit={handleSubmit}>
                        <div className="formRow">
                            <label className="label">Email</label>
                            <input
                                className="input"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@company.com"
                                required
                            />
                        </div>

                        <div className="formRow">
                            <label className="label">Password</label>
                            <input
                                className="input"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <div className="formActions">
                            <button className="btn btnPrimary" type="submit">
                                Login
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;