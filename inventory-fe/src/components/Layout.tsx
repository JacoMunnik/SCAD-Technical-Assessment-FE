import React from 'react';
import { Link } from 'react-router-dom';

interface LayoutProps {
    children?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="appShell">
            <header className="appHeader">
                <div className="appHeaderInner">
                    <div className="brand">
                        <Link to="/" className="brandTitle">
                            Inventory Management
                        </Link>
                        <span className="brandTag">SCAD Skills Test</span>
                    </div>

                    <nav className="nav">
                        <Link className="navLink" to="/products">
                            Products
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="appMain">
                <div className="container">{children}</div>
            </main>

            <footer className="appFooter">
                <div className="footerInner">
                    <span>&copy; {new Date().getFullYear()} SCAD Software</span>
                    <span className="muted">Frontend: React + nginx</span>
                </div>
            </footer>
        </div>
    );
};

export default Layout;