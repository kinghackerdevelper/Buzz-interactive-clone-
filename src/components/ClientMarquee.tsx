import { CLIENT_LOGOS } from '../utils/agencyData';

export function ClientMarquee() {
  const repeatedClients = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section aria-label="Featured Clients" className="w-full overflow-hidden bg-white py-12 md:py-20">
      <div className="animate-buzz-marquee flex items-center">
        {repeatedClients.map((client, index) => (
          <div
            key={`${client.name}-${index}`}
            className="group relative flex shrink-0 items-center gap-8 px-6 md:gap-14 md:px-10"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#e6e6e6]" aria-hidden="true" />
            <div className="relative flex items-center justify-center py-2">
              <p className="whitespace-nowrap text-lg font-normal text-black/25 transition-opacity duration-300 group-hover:opacity-0 md:text-[1.625rem]">
                {client.name}
              </p>
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                className="pointer-events-none absolute inset-0 m-auto max-h-10 max-w-[140px] object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
