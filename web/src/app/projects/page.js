export default function Projects() {
    return (
        <main className="pt-24 px-10">
            <h1 className="text-4xl font-bold font-ovo">My Projects</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {/* Project cards will go here */}
                <div className="p-6 border rounded-xl hover:shadow-lg transition">
                    <h2 className="text-xl font-bold font-outfit">Coming Soon</h2>
                    <p className="text-gray-600 mt-2">I am currently building some amazing things. Stay tuned!</p>
                </div>
            </div>
        </main>
    );
}
