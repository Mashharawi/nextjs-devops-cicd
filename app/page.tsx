
export default function Home() {
  const services = [
    { name: "Frontend Application", status: "Running", port: "3000" },
    { name: "Backend API", status: "Planned", port: "8000" },
    { name: "Database", status: "Planned", port: "5432" },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <p className="text-blue-400 font-semibold">
            DEVOPS TRAINING PROJECT
          </p>
          <h1 className="text-4xl font-bold mt-3">
            Application Dashboard
          </h1>
          <p className="text-slate-400 mt-3">
            A practical CI/CD demonstration using Next.js,
            Docker, and GitHub Actions.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-3 mb-10">
          <div className="bg-slate-900 p-6 rounded-xl">
            <p className="text-slate-400">Application</p>
            <h2 className="text-2xl font-bold mt-2">Next.js</h2>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <p className="text-slate-400">Environment</p>
            <h2 className="text-2xl font-bold mt-2">Development</h2>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <p className="text-slate-400">Pipeline</p>
            <h2 className="text-2xl font-bold mt-2">Coming Soon</h2>
          </div>
        </section>

        <section className="bg-slate-900 rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-5">
            Services Overview
          </h2>

          <div className="space-y-4">
            {services.map((service) => (
              <div
                key={service.name}
                className="flex flex-col sm:flex-row sm:justify-between
                sm:items-center border-b border-slate-700 pb-4 gap-2"
              >
                <div>
                  <h3 className="font-medium">{service.name}</h3>
                  <p className="text-sm text-slate-400">
                    Port: {service.port}
                  </p>
                </div>

                <span
                  className={`text-sm font-semibold ${
                    service.status === "Running"
                      ? "text-green-400"
                      : "text-yellow-400"
                  }`}
                >
                  {service.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-10 text-center text-slate-500 text-sm">
          DevOps CI/CD Practical Project
        </footer>
      </div>
    </main>
  );
}
