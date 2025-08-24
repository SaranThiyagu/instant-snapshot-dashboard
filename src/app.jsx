import { useState, useEffect } from "react";
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(false);

  const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "YOUR_CLIENT_ID";
  const GA4_PROPERTY = import.meta.env.VITE_GA4_PROPERTY_ID || "properties/123456789";

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => {
      window.google?.accounts?.id.initialize({
        client_id: CLIENT_ID,
        callback: handleCredentialResponse,
      });
      window.google?.accounts?.id.renderButton(
        document.getElementById("signin"),
        { theme: "outline", size: "large" }
      );
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleCredentialResponse = (response) => {
    setLoading(true);
    setTimeout(() => {
      setSignedIn(true);
      setLoading(false);
    }, 1500); // Simulate API delay
  };

  const signOut = () => {
    setSignedIn(false);
  };

  const metrics = {
    impressions: { value: "128K", trend: "+9%", up: true },
    clicks: { value: "8.2K", trend: "+12%", up: true },
    ctr: { value: "6.4%", trend: "+1.2%", up: true },
    position: { value: "4.2", trend: "↓0.3", up: false },
    sessions: { value: "15.4K", trend: "+7%", up: true },
    conversions: { value: "320", trend: "+15%", up: true },
    bounceRate: { value: "58%", trend: "↓4%", up: true },
    engagement: { value: "2m 18s", trend: "↑", up: true },
  };

  const aiSummary = `
    Organic performance is strong this week. Your new blog post on 'eco-friendly home products' 
    is ranking well and driving conversions. However, mobile bounce rate remains high (68%) — 
    consider improving load time or simplifying the layout.
  `;

  const mobileData = {
    labels: ["Mobile", "Desktop"],
    datasets: [{  [58, 42], backgroundColor: ["#4F46E5", "#818CF8"] }],
  };

  const trafficData = {
    labels: ["Organic", "Direct", "Social", "Referral"],
    datasets: [{  [62, 18, 12, 8], backgroundColor: ["#4F46E5", "#6B7280", "#10B981", "#F59E0B"] }],
  };

  const chartOptions = { responsive: true, plugins: { legend: { position: "right" } }, cutout: "70%" };

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}>
      <header className="p-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Instant Snapshot Dashboard</h1>
            <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
              {signedIn ? "Connected to Google" : "Sign in to view your data"}
            </p>
          </div>
          <div className="flex items-center gap-4">
            {!signedIn ? (
              <div id="signin"></div>
            ) : (
              <button onClick={signOut} className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
                Sign Out
              </button>
            )}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full ${darkMode ? "bg-yellow-400 text-gray-900" : "bg-gray-800 text-white"}`}
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 space-y-6">
        {loading && (
          <div className="text-center py-10">
            <p className="text-lg">Loading your data...</p>
          </div>
        )}

        {!signedIn && !loading && (
          <div className="text-center py-20">
            <h2 className="text-2xl mb-4">Sign in with Google to view your analytics</h2>
            <p className="text-gray-500">Connect GSC and GA4 to unlock real-time insights.</p>
          </div>
        )}

        {signedIn && !loading && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(metrics).map(([key, data]) => (
                <div key={key} className={`p-5 rounded-xl shadow-sm border ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
                  <h3 className={`text-sm font-medium ${darkMode ? "text-gray-400" : "text-gray-600"}`}>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</h3>
                  <div className="flex items-center mt-1">
                    <span className="text-2xl font-bold">{data.value}</span>
                    <span className={`ml-2 text-sm font-semibold ${data.up ? "text-emerald-500" : "text-red-500"}`}>{data.trend}</span>
                  </div>
                  <div className="mt-3">
                    <svg width="100%" height="30" className={darkMode ? "text-gray-600" : "text-indigo-600"}>
                      <polyline fill="none" stroke="currentColor" strokeWidth="2" points="0,25 20,20 40,22 60,15 80,18 100,10" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            <section className={`p-6 rounded-xl ${darkMode ? "bg-indigo-900/40" : "bg-indigo-50"} border-l-4 border-indigo-500`}>
              <div className="flex items-start">
                <span className="text-2xl mr-3">💡</span>
                <div>
                  <h2 className="font-semibold text-lg">AI Insight Summary</h2>
                  <p className="mt-2 text-sm leading-relaxed whitespace-pre-line">{aiSummary.trim()}</p>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className={`p-6 rounded-xl ${darkMode ? "bg-gray-800" : "bg-white"} shadow-sm border ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
                <h2 className="text-lg font-semibold mb-4">🔥 Trending Content</h2>
                <ul className="space-y-4">
                  <li>
                    <p className="font-medium">/blog/eco-home-products</p>
                    <p className={darkMode ? "text-gray-400" : "text-gray-600"}>+42% impressions | 1.1K clicks | 5.8% CTR</p>
                    <p className="text-sm mt-1 italic text-indigo-600 dark:text-indigo-400">→ These posts are gaining momentum — add internal links.</p>
                  </li>
                </ul>
              </div>

              <div className={`p-6 rounded-xl ${darkMode ? "bg-gray-800" : "bg-white"} shadow-sm border ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
                <h2 className="text-lg font-semibold mb-4">📱 Mobile Performance</h2>
                <Bar data={mobileData} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { y: { display: false } } }} height={80} />
                <p className={`text-sm mt-2 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>CTR: Mobile 5.1% | Desktop 7.3%</p>
                <p className="text-sm mt-2 italic text-red-500">→ Desktop converts better. Optimize mobile CTAs.</p>
              </div>
            </div>

            <div className={`p-6 rounded-xl ${darkMode ? "bg-gray-800" : "bg-white"} shadow-sm border ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
              <h2 className="text-lg font-semibold mb-4">🌐 Traffic Sources</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="h-64">
                  <Doughnut data={trafficData} options={chartOptions} />
                </div>
                <div>
                  <ul className="space-y-2">
                    {trafficData.labels.map((label, i) => (
                      <li key={label} className="flex items-center text-sm">
                        <span className="inline-block w-4 h-4 rounded-full mr-2" style={{ backgroundColor: trafficData.datasets[0].backgroundColor[i] }}></span>
                        {label}: {trafficData.datasets[0].data[i]}%
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm mt-4 italic text-green-600 dark:text-green-400">→ Organic growth is accelerating — keep building content.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className={`px-4 py-2 rounded-lg text-sm font-medium ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}>
                🔄 Refresh Data
              </button>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">
                📥 Export PDF
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}