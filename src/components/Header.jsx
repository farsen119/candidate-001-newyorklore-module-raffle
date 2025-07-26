import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const location = useLocation();

    // Active styling for nav links
    const navLinkStyle = (to, solid = false) => ({
        fontFamily: "'Lora', serif",
        background: solid ? '#E91E63' : 'transparent',
        color: solid ? '#fff' : '#424242',
        border: solid ? '1px solid #E91E63' : '1px solid #424242',
        boxShadow: solid ? '0 1px 4px rgba(233,30,99,0.08)' : undefined,
        ...(location.pathname === to && !solid
            ? { borderColor: '#E91E63', color: '#E91E63' }
            : {}),
        transition: 'all 0.2s',
    });

    return (
        // Sticky header with drop shadow, high z-index
        <header
            className="sticky top-0 z-50 bg-white"
            style={{
                boxShadow: '0 2px 12px rgba(66,66,66,0.08)'
            }}
        >
            {/* Navigation Bar */}
            <nav
                className="border-b"
                style={{
                    borderColor: '#E91E63',
                    background: '#fff'
                }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        {/* Logo */}
                        <div className="flex items-center">
                            <Link
                                to="/"
                                aria-label="New York Lore – Home"
                                className="text-2xl font-bold"
                                style={{
                                    color: '#E91E63',
                                    fontFamily: "'Playfair Display', serif",
                                    letterSpacing: '0.5px'
                                }}
                            >
                                New York Lore
                            </Link>
                        </div>
                        {/* Nav Links */}
                        <div className="flex items-center space-x-4">
                            {/* Home - Ghost button */}
                            <Link
                                to="/"
                                className="px-4 py-2 rounded-md border font-medium focus:outline-none"
                                style={navLinkStyle("/", false)}
                            >
                                Home
                            </Link>
                            {/* Stories - Ghost button */}
                            <Link
                                to="/stories"
                                className="px-4 py-2 rounded-md border font-medium focus:outline-none"
                                style={navLinkStyle("/stories", false)}
                            >
                                Stories
                            </Link>
                            {/* Submit - Solid coral button */}
                            <Link
                                to="/submit"
                                className="px-4 py-2 rounded-md font-medium text-white focus:outline-none"
                                style={navLinkStyle("/submit", true)}
                            >
                                Submit
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;