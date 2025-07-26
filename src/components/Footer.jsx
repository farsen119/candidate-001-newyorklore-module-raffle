import React from 'react';

const Footer = () => {
    return (
        <footer
            className="py-12 border-t"
            style={{
                background: '#FAFAF4', // neutral ivory
                borderColor: '#F1F1F1', // light gray
                color: '#424242', // accent charcoal
                fontFamily: "'Lora', serif"
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
                {/* About */}
                <div>
                    <h3
                        className="mb-2"
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: 20,
                            fontWeight: 700,
                            color: '#E91E63'
                        }}
                    >
                        About New York Lore
                    </h3>
                    <p className="text-sm" style={{ color: '#424242' }}>
                        Discover and share the hidden stories, legends, and cultural snapshots of New York City.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3
                        className="mb-2"
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: 20,
                            fontWeight: 700,
                            color: '#E91E63'
                        }}
                    >
                        Quick Links
                    </h3>
                    <ul className="space-y-1 text-sm">
                        <li>
                            <a href="/" className="btn-ghost" style={{ fontFamily: "'Lora', serif", color: '#424242', textDecoration: 'none' }}>
                                Home
                            </a>
                        </li>
                        <li>
                            <a href="/stories" className="btn-ghost" style={{ fontFamily: "'Lora', serif", color: '#424242', textDecoration: 'none' }}>
                                Stories
                            </a>
                        </li>
                        <li>
                            <a href="/submit" className="btn-ghost" style={{ fontFamily: "'Lora', serif", color: '#424242', textDecoration: 'none' }}>
                                Submit
                            </a>
                        </li>
                        <li>
                            <a href="mailto:contact@newyorklore.example.com" className="btn-ghost" style={{ fontFamily: "'Lora', serif", color: '#424242', textDecoration: 'none' }}>
                                Contact by Mail
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Resources */}
                <div>
                    <h3
                        className="mb-2"
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: 20,
                            fontWeight: 700,
                            color: '#E91E63'
                        }}
                    >
                        Resources
                    </h3>
                    <ul className="space-y-1 text-sm">
                        <li>
                            <a href="#" className="btn-ghost" style={{ fontFamily: "'Lora', serif", color: '#424242', textDecoration: 'none' }}>
                                FAQ
                            </a>
                        </li>
                        <li>
                            <a href="#" className="btn-ghost" style={{ fontFamily: "'Lora', serif", color: '#424242', textDecoration: 'none' }}>
                                Privacy
                            </a>
                        </li>
                        <li>
                            <a href="#" className="btn-ghost" style={{ fontFamily: "'Lora', serif", color: '#424242', textDecoration: 'none' }}>
                                Terms
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Copyright */}
                <div className="flex flex-col justify-between">
                    <div>
                        <h3
                            className="mb-2"
                            style={{
                                fontFamily: "'Playfair Display', serif",
                                fontSize: 20,
                                fontWeight: 700,
                                color: '#E91E63'
                            }}
                        >
                            New York Lore
                        </h3>
                        <p className="text-sm" style={{ color: '#424242' }}>
                            © 2025 NewYorkLore.com<br />
                            Made with <span style={{ color: '#E91E63' }}>♥</span> in NYC
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;