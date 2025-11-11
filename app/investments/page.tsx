import React from "react";
import { FaCity, FaChartLine, FaUsers, FaShieldAlt } from "react-icons/fa";
import { GiMoneyStack } from "react-icons/gi";
import { MdTrendingUp } from "react-icons/md";

const InvestmentsPage = () => {
  return (
    <div className="main-container pt-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent">
            Fractional Real Estate Investing
          </span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Start investing in premium real estate with as little as $1,000.
          Diversify your portfolio with fractional ownership powered by blockchain.
        </p>
      </div>

      {/* Coming Soon Banner */}
      <div className="bg-gradient-to-br from-emerald-50 via-sky-50 to-purple-50 rounded-2xl p-12 mb-12 text-center border border-slate-200 shadow-lg">
        <div className="inline-block bg-gradient-to-r from-emerald-500 to-sky-500 text-white px-6 py-2 rounded-full font-semibold mb-6">
          Coming Soon in Phase 2
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-4">
          Fractional Ownership Platform
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto mb-8">
          We're building the most transparent, accessible fractional real estate
          investment platform powered by blockchain technology. Join our waitlist
          to be the first to know when we launch.
        </p>
        <button className="bg-gradient-to-r from-emerald-500 to-sky-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-md">
          Join Waitlist
        </button>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition">
          <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
            <GiMoneyStack className="text-2xl text-emerald-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            Low Minimum Investment
          </h3>
          <p className="text-slate-600">
            Start with just $1,000. No need for hundreds of thousands to invest
            in real estate.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition">
          <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center mb-4">
            <FaChartLine className="text-2xl text-sky-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            Passive Income
          </h3>
          <p className="text-slate-600">
            Earn monthly rental income automatically distributed to your wallet.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <FaCity className="text-2xl text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            Diversified Portfolio
          </h3>
          <p className="text-slate-600">
            Invest in multiple properties across different markets and property
            types.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition">
          <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
            <FaShieldAlt className="text-2xl text-emerald-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            Blockchain Secured
          </h3>
          <p className="text-slate-600">
            All ownership records stored on blockchain for transparency and
            security.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition">
          <div className="w-12 h-12 bg-sky-100 rounded-lg flex items-center justify-center mb-4">
            <MdTrendingUp className="text-2xl text-sky-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            Property Appreciation
          </h3>
          <p className="text-slate-600">
            Benefit from long-term property value appreciation in prime
            locations.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <FaUsers className="text-2xl text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            Community Driven
          </h3>
          <p className="text-slate-600">
            Join thousands of investors democratizing real estate ownership.
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white rounded-2xl p-8 md:p-12 shadow-md border border-slate-200 mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              1
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">
              Browse Properties
            </h3>
            <p className="text-sm text-slate-600">
              Explore vetted investment properties with detailed analytics
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              2
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">
              Purchase Shares
            </h3>
            <p className="text-sm text-slate-600">
              Buy fractional shares starting from $1,000 per property
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              3
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">
              Earn Income
            </h3>
            <p className="text-sm text-slate-600">
              Receive monthly rental income proportional to your shares
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-sky-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              4
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">
              Trade or Hold
            </h3>
            <p className="text-sm text-slate-600">
              Sell your shares on secondary market or hold for appreciation
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Teaser */}
      <div className="bg-slate-50 rounded-2xl p-8 text-center border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          Questions About Fractional Investing?
        </h2>
        <p className="text-slate-600 mb-6">
          Chat with Reya, our AI agent, to learn more about how fractional real
          estate ownership works.
        </p>
        <button
          onClick={() => {
            // This would open the Reya chat
            const event = new CustomEvent("openReyaChat");
            window.dispatchEvent(event);
          }}
          className="bg-gradient-to-r from-sky-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition inline-flex items-center gap-2"
        >
          <span>Chat with Reya</span>
          <span>💬</span>
        </button>
      </div>
    </div>
  );
};

export default InvestmentsPage;
