import Banner from "./components/Banner";
import BannerMerge from "./components/BannerClsxMerge";
import Hero from "./components/Hero";
import TagList from "./components/TagList";
import type { Tag } from "./components/TagList";
import type { Profile } from "./components/ProfileCard";
import ProfileCard from "./components/ProfileCard";
import Counter from "./components/Counter";
import ListGenerator from "./components/ListGenerator";

const tags: Tag[] = [
  { content: "Beginner-Friendly", color: "green" },
  { content: "AI-Powered", color: "indigo" },
  { content: "Trending", color: "amber" },
  { content: "Urgent", color: "red" },
  { content: "Featured", color: "blue" },
  { content: "Premium", color: "indigo" },
  { content: "New Release", color: "green" },
  { content: "Limited Time", color: "amber" },
];

const profiles: Profile[] = [
  {
    id: 1,
    name: "Max Bruzee",
    bio: "Learning React, Tailwind, and TypeScript one component at a time.",
    badges: ["Fast Learner", "Dark Mode", "Component Wizard"],
    isOnline: true,
  },
  {
    id: 2,
    name: "Sarah Delgado",
    bio: null,
    badges: ["Early Adopter", "UI Nerd"],
    isOnline: false,
  },
  {
    id: 3,
    name: "Marcus Chen",
    bio: "Frontend engineer exploring React component patterns.",
    badges: [],
    isOnline: true,
  },
  {
    id: 4,
    name: "Ava Thompson",
    bio: "Coffee-powered designer working on better onboarding flows.",
    badges: ["Design Systems", "Figma Pro", "Tailwind Lover"],
    isOnline: false,
  },
  {
    id: 5,
    name: "Leo Park",
    bio: "Just vibing and writing clean JavaScript.",
    badges: ["Chill Coder"],
    isOnline: true,
  },
];

function App() {
  return (
    <div
      className="min-h-screen flex flex-col items-center 
     bg-gray-900 text-slate-50"
    >
      <main className="w-full  px-4 py-8 space-y-6">
        <Hero />

        <Banner type="notice" title="This component WORKS">
          Content that goes in where the "children" prop lives...
        </Banner>
        <Banner type="green" title="This is a green variant">
          We used the simplest method of string literal to make these banners
        </Banner>
        <Banner type="red" title="How about a Red one">
          Just trying a bunch of random stuff out in this file
        </Banner>
        <Banner type="blue" title="Might as well make a blue">
          Was I going to make it and not try it out?
        </Banner>
        <BannerMerge type="first" title="First try with clsx">
          and twMerge thrown in the mix
        </BannerMerge>
        <BannerMerge type="second" title="We're slowly working out the kinks">
          messing with the tools and figuring out our strategy for now.
        </BannerMerge>
        <div className="flex flex-wrap gap-2 justify-start items-center w-full border-2 p-2 border-yellow-800 rounded-2xl">
          {tags.map((tag) => (
            <TagList key={tag.content} color={tag.color}>
              {tag.content}
            </TagList>
          ))}
        </div>
        <div className="max-w-5xl flex flex-wrap w-full gap-8 justify-center">
          {profiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              name={profile.name}
              bio={profile.bio}
              badges={profile.badges}
              isOnline={profile.isOnline}
            />
          ))}
        </div>
        <div className="flex flex-col gap-4 justify-center items-center m-8">
          <h2 className="text-5xl text-amber-50">Random Counter</h2>
          <Counter />
        </div>
        <div className="flex flex-col gap-4 justify-center items-center m-8">
          <ListGenerator />
        </div>
      </main>
    </div>
  );
}

export default App;
