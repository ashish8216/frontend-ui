import type { Team } from '@/types';

export default function TeamData({ teams }: { teams: Team[] }) {
    return (
        <section className="bg-gray-50 py-16">
            <div className="container">
                <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
                    {teams.map((team) => (
                        <div
                            key={team.id}
                            className="group overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:shadow-xl"
                        >
                            {/* Image */}
                            <div className="relative overflow-hidden">
                                <img
                                    src={`/storage/${team.photo}`}
                                    alt={team.name}
                                    width={256}
                                    height={256}
                                    fetchPriority="high"
                                    className="w-full object-contain transition duration-500 group-hover:scale-110 md:h-64"
                                />
                            </div>

                            {/* Info */}
                            <div className="p-4 text-center">
                                <b className="text-lg font-bold text-gray-800">
                                    {team.name}
                                </b>

                                <p className="font-medium text-green-800">
                                    {team.position}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
