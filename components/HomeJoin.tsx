"use client";
import React from "react";
import ActionCard from "./ActionCard";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import Link from "next/link";

const HomeJoin = () => {
  const [joinRoomOpen, setJoinRoomOpen] = React.useState(false);
  const [joinCode, setJoinCode] = React.useState("");
  return (
    <>
      <div className="flex justify-between gap-4">
        <ActionCard
          icon="🔒"
          title="Join"
          onClick={() => setJoinRoomOpen((prev) => !prev)}
        />
        <ActionCard
          icon="📅"
          title="Schedule"
          onClick={() => alert("Coming Soon")}
        />
      </div>
      {joinRoomOpen && (
        <div className="flex flex-col my-2 gap-4">
          <h3 className="opacity-50">Enter Your Room Details Here</h3>
          <Input
            className="text-center"
            placeholder="MEET-XXXXXX"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value)}
          />
          <Link href={`rooms/MEET-${joinCode}`}>
            <Button className="w-full">Connect To Orbit</Button>
          </Link>
        </div>
      )}
    </>
  );
};

export default HomeJoin;
