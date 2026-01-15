import React from "react";
import Header from "@/components/Header";
import { RoomClient } from "@/components/room/RoomClient";

type RoomPageProps = {
  params: { id: string };
};

const RoomPage = async ({ params }: RoomPageProps) => {
  const { id } = await params;

  if (!id) return "Loading...";
  return (
    <div className="min-w-screen min-h-screen flex flex-col items-center px-5 pt-10 pb-8">
      <Header />

      <p className="uppercase font-semibold opacity-50 mt-4">
        Room: <span className="text-amber-300">{id}</span>
      </p>

      <RoomClient roomId={id} />
    </div>
  );
};

export default RoomPage;
