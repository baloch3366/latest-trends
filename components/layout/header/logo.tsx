import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
    >
      <div
        className="
        h-11
        w-11
        rounded-xl
        bg-indigo-600
        text-white
        flex
        items-center
        justify-center
        font-bold
        text-lg
      "
      >
        TS
      </div>

      <div>

        <h1 className="text-xl font-bold">
          TrendStore
        </h1>

        <p className="text-xs text-gray-500">
          Premium Fashion
        </p>

      </div>
    </Link>
  );
}