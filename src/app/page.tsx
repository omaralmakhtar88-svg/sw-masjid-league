export default function Home() {
  return (
    <main className="min-h-screen bg-green-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">
          SW Masjid Soccer League
        </h1>

        <p className="text-xl mb-8">
          Welcome to the official SW Masjid Soccer League website.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-green-800 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-3">Teams</h2>
            <p>View teams and captains.</p>
          </div>

          <div className="bg-green-800 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-3">Schedule</h2>
            <p>See upcoming games and times.</p>
          </div>

          <div className="bg-green-800 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-3">Standings</h2>
            <p>Track league rankings and statistics.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
