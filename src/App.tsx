function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 h-14 flex items-center">
          <h1 className="text-lg font-semibold">Product Search Exercise</h1>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col">
          <div className="flex gap-2 items-center">
            <input
              className="flex-1"
              placeholder="Type product name"
              type="text"
            />
            <input id="instock-checkbox" className="flex-0" type="checkbox" />
            <label className="m-0" htmlFor="instock-checkbox">
              Show only items in stock
            </label>
          </div>
          <ul className="border rounded-lg p-2 border-slate-300">
            <li>MacBook Air - Laptop</li>
            <li>MacBook Pro - Laptop</li>
            <li>iPhone 17 - Phone</li>
            <li>etc...</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default App;
