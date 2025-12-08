export interface Profile {
  id: number;
  name: string;
  bio: string | null;
  badges: string[];
  isOnline: boolean;
}

export interface ProfileCardProps {
  name: string;
  bio: string | null;
  badges: string[];
  isOnline: boolean;
}

export default function ProfileCard({
  name,
  bio,
  badges,
  isOnline,
}: ProfileCardProps) {
  return (
    <div className="w-60 h-90 flex flex-col justify-between items-start shrink-0 p-4 border-2 border-amber-700 text-amber-50 rounded-2xl">
      <div className="flex flex-col gap-1 w-full">
        <div className="flex justify-between items-start w-full">
          <h3 className="text-3xl font-medium">{name}</h3>
          {isOnline && <img alt="" src="./src/assets/GlobeAlt.svg" />}
        </div>
        {!bio ? (
          <p className="text-xl text-stone-500 text-center ">No Bio Written</p>
        ) : (
          <p className="text-xl">{bio}</p>
        )}
      </div>
      {badges.length < 1 ? (
        <p className="text-xl text-stone-500 text-center">No Badges Yet</p>
      ) : (
        <div className="w-full p-2 flex flex-col gap-2 items-stretch border-blue-600 border-2 rounded-2xl">
          {badges.map((badge) => (
            <div
              key={badge}
              className="flex justify-center items-center px-2.5 py-1 border-amber-300 border-2 rounded-lg text-sm"
            >
              {badge}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
