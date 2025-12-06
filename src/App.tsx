import Banner from "./components/Banner";
import "./App.css";

function App() {
  return (
    <div
      className="min-h-screen flex flex-col items-center 
     bg-slate-950 text-slate-50"
    >
      <main className="w-full max-w-3xl px-4 py-8 space-y-6">
        <h1 className="text-2xl font-bold mb-4">React Practice Sandbox</h1>

        <Banner type="error" title="Test">
          Teeeeeesssstttttt
        </Banner>
      </main>
    </div>
  );
}

export default App;
