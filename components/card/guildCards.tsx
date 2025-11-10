import GuildCardItem from "./guildCardItem"

export default function GuildCard() {
  return (
    <div className="container flex flex-row gap-6 mt-6" id="guild-cards">
        <div className="w-1/3">
          <GuildCardItem />
        </div>
        <div className="w-1/3">
          <GuildCardItem />
        </div>
        <div className="w-1/3">
          <GuildCardItem />
        </div>
      </div>
  )
}