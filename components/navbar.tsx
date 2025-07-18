import Image from "next/image";

export default function TopNav() {
  // Placeholder user data
  const user = {
    name: "Jane Doe",
    avatar: "/avatar.png", // Place a default avatar in /public
  };

  return (
    <header className="flex items-center justify-end h-16 px-6 bg-white border-b">
      <div className="flex items-center space-x-3">
        <span className="text-gray-700 font-medium">{user.name}</span>
        <Image
          src={user.avatar}
          alt="User Avatar"
          width={36}
          height={36}
          className="rounded-full"
        />
      </div>
    </header>
  );
}