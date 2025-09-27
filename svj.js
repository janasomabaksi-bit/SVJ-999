import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Gamepad2, Search } from "lucide-react";

const gamesList = [
  { id: 1, title: "Free Fire", genre: "Battle Royale", image: "https://via.placeholder.com/300x200" },
  { id: 2, title: "PUBG Mobile", genre: "Shooter", image: "https://via.placeholder.com/300x200" },
  { id: 3, title: "Minecraft", genre: "Sandbox", image: "https://via.placeholder.com/300x200" },
  { id: 4, title: "Fortnite", genre: "Battle Royale", image: "https://via.placeholder.com/300x200" },
  { id: 5, title: "Valorant", genre: "FPS", image: "https://via.placeholder.com/300x200" },
];

export default function GamingWebsite() {
  const [search, setSearch] = useState("");

  const filteredGames = gamesList.filter((game) =>
    game.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-2">
          <Gamepad2 className="w-8 h-8 text-blue-400" />
          <h1 className="text-2xl font-bold">Gamer's Hub</h1>
        </div>
        <div className="flex items-center space-x-2">
          <Input
            type="text"
            placeholder="Search games..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-gray-800 border-gray-700 text-white"
          />
          <Button className="bg-blue-500 hover:bg-blue-600">
            <Search className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredGames.map((game) => (
          <motion.div
            key={game.id}
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer"
          >
            <Card className="bg-gray-800 border-gray-700 shadow-lg">
              <img
                src={game.image}
                alt={game.title}
                className="w-full h-40 object-cover rounded-t-2xl"
              />
              <CardContent className="p-4">
                <h2 className="text-lg font-semibold">{game.title}</h2>
                <p className="text-gray-400 text-sm">{game.genre}</p>
                <Button className="mt-3 w-full bg-blue-500 hover:bg-blue-600">
                  Play Now
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-500 text-sm">
        © 2025 Gamer's Hub. All rights reserved.
      </footer>
    </div>
  );
}