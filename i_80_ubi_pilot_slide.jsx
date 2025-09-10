export default function Slide() {
  return (
    <div className="w-full h-screen bg-white flex flex-col p-8">
      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-6">
        Leading the AI Transition: The I-80 Workers Dividend Pilot
      </h1>

      {/* Regional Benefits + Pillars Section */}
      <div className="grid grid-cols-2 gap-6 items-center flex-grow">
        {/* Proposed Regional Benefits */}
        <div className="flex flex-col justify-center border rounded-2xl shadow p-6 bg-gray-50 space-y-4">
          <h2 className="text-xl font-bold text-center mb-2">Proposed Regional Benefits</h2>
          <ul className="list-disc list-inside text-left space-y-2 text-gray-700">
            <li><span className="font-semibold">GDP Boost:</span> Automation dividends could add ~0.3% GDP annually (~$7B across corridor states).</li>
            <li><span className="font-semibold">Safer Highways:</span> Tying incentives to automation safety could cut crashes by 10–15%.</li>
            <li><span className="font-semibold">Stronger Communities:</span> UBI recycling into local economies supports small business revenues by 5–10%.</li>
            <li><span className="font-semibold">Managed Job Transition:</span> Covers up to 94% of at-risk operator-hours, softening displacement shocks.</li>
            <li><span className="font-semibold">Leadership Advantage:</span> Corridor compact sets national precedent for automation transition.</li>
          </ul>
        </div>

        {/* Three Core Pillars */}
        <div className="space-y-4">
          <div className="p-4 border rounded-2xl shadow">
            <h2 className="font-bold text-xl">1. Worker Dividend</h2>
            <p>Funded by automation gains (AV-miles, ton-miles, carbon rents).</p>
          </div>
          <div className="p-4 border rounded-2xl shadow">
            <h2 className="font-bold text-xl">2. Accountable Trust</h2>
            <p>Independent governance with worker reps and citizen juries.</p>
          </div>
          <div className="p-4 border rounded-2xl shadow">
            <h2 className="font-bold text-xl">3. Proven Results</h2>
            <p>Public dashboard tracks stability, safety, and price impacts.</p>
          </div>
        </div>
      </div>

      {/* Dashboard Mockup with Numbers */}
      <div className="grid grid-cols-3 gap-4 mt-8">
        <div className="p-4 bg-green-100 border rounded-2xl text-center">
          <h3 className="font-bold">Household Stability</h3>
          <p className="text-green-700 text-lg">Poverty gap ↓ 30%</p>
        </div>
        <div className="p-4 bg-green-100 border rounded-2xl text-center">
          <h3 className="font-bold">Safety Gains</h3>
          <p className="text-green-700 text-lg">Crash rate ↓ 12%</p>
        </div>
        <div className="p-4 bg-green-100 border rounded-2xl text-center">
          <h3 className="font-bold">Local Resilience</h3>
          <p className="text-green-700 text-lg">Small biz rev ↑ 7%</p>
        </div>
      </div>

      {/* Why these metrics (concise rationale) */}
      <div className="mt-3 grid grid-cols-3 gap-4 text-xs text-gray-600">
        <div className="px-2">
          <p><span className="font-semibold">Household Stability:</span> UBI reduces poverty gaps and buffers income shocks.</p>
        </div>
        <div className="px-2">
          <p><span className="font-semibold">Safety Gains:</span> Automation-linked payouts align incentives with safer highways.</p>
        </div>
        <div className="px-2">
          <p><span className="font-semibold">Local Resilience:</span> Cash circulation into communities drives small business growth.</p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-8 text-center">
        <h2 className="text-2xl font-bold">Champion the 5-State Compact</h2>
        <p className="text-gray-600">Make automation work for workers, not just machines.</p>
      </div>
    </div>
  );
}
