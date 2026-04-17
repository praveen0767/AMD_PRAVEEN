export default function ServicesRail() {
    const services = [
        { title: 'WHYbY Pharmacy', desc: 'Prescriptions delivered in 2 hours', icon: '⚕️' },
        { title: 'Auto Care', desc: 'Tires, batteries & oil changes', icon: '🚗' },
        { title: 'Tech Setup', desc: 'Expert home installation', icon: '🛠️' },
        { title: 'Travel Hub', desc: 'Book flights & hotels', icon: '✈️' }
    ];

    return (
        <section className="bg-blue-50 border border-blue-100 rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-black tracking-tight text-blue-900 mb-6">Essential Services</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {services.map(service => (
                    <div key={service.title} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                        <div className="text-3xl bg-blue-50 p-3 rounded-xl shrink-0">{service.icon}</div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-sm">{service.title}</h3>
                            <p className="text-xs text-gray-500 font-medium mt-1 leading-snug">{service.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
