"use client";

import { Helmet } from "react-helmet";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { createStripeSession } from "../api/stripeApi";

const FoundersAccess = () => {
    // This is the component that handles the Stripe payment UI

    const handleCheckout = async () => {
        try {
            const result = await createStripeSession();
            if (result.url) {
                // Redirect user to Stripe Checkout page
                window.location.href = result.url;
            } else {
                toast.error("Failed to start payment. Please try again.");
            }
        } catch (error) {
            console.error("Stripe checkout error:", error);
            toast.error("An error occurred during payment.");
        }
    };

    return (
        <>
            <Helmet>
                <title>Founders' Access | New York Lore</title>
                <meta name="description" content="Get exclusive Founders' Access to New York Lore." />
            </Helmet>

            <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center p-4">
                <div className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-lg w-full text-center border border-gray-700">
                    <h1 className="text-3xl sm:text-4xl font-bold text-emerald-400 mb-4">
                        Founders' Access
                    </h1>
                    <p className="text-lg text-gray-300 mb-6">
                        Unlock exclusive features and support our community for a one-time payment.
                    </p>
                    <div className="bg-gray-700 p-6 rounded-lg mb-6">
                        <p className="text-xl font-semibold text-white">Price: $19.00</p>
                    </div>
                    <p className="text-sm text-gray-400 mb-6">
                        Includes:
                        <ul className="list-disc list-inside text-left mt-2 mx-auto max-w-xs">
                            <li>Ad-free experience</li>
                            <li>Priority story submission</li>
                            <li>Exclusive digital badge</li>
                            <li>Early access to new features</li>
                        </ul>
                    </p>
                    <button
                        onClick={handleCheckout}
                        className="w-full py-3 px-6 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors duration-300"
                    >
                        Buy Now
                    </button>
                    <p className="mt-4 text-xs text-gray-500">
                        Powered by Stripe. Your payment is secure.
                    </p>
                </div>
            </div>
        </>
    );
};

export default FoundersAccess;
