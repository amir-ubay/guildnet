import GuildCard from "../../components/card/guildCards";
export default function GuildsPage() {
  return (
    <div className="">
      <div id="dashboard-title" className="flex justify-between">
        <div>
          <h1 className="text-2xl font-semibold mt-4">Guilds Directory</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Find the best guild according to your skills
          </p>
        </div>
        <div className="self-end-safe">
          <button type="button" className="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-blue-600 text-white shadow-2xs hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-800 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-700 dark:focus:bg-neutral-700">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4 tex-white">
              <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
            </svg>
            Submit Guild
          </button>
        </div>
      </div>
      <div>
        <GuildCard />
      </div>
    </div>
  );
}