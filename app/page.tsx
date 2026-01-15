import ActionCard from "@/components/ActionCard";
import Header from "@/components/Header";
import HomeJoin from "@/components/HomeJoin";

export default function Home() {
  return (
    <div className="min-w-screen min-h-screen flex flex-col justify-center items-center px-10">
      <Header />
      <main className="w-full flex justify-center mt-10">
        <div className="flex flex-col w-full max-w-125 gap-4">
          <ActionCard
            icon="⚡️"
            title="Start Insant Class"
            description="Create Room & Take Floor"
            href="rooms/1"
          />
          <HomeJoin />
        </div>
      </main>
    </div>
  );
}
