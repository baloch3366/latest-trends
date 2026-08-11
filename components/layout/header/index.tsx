
import AnnouncementBar from "./announcementBar";
import Logo from "./logo";
import Navigation from "./navigation";
import Search from "./search";
import Menu from "./menu";

export default function Header() {
  return (
    <>
      <AnnouncementBar />

      <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
        {/* Main Header */}
        <div className="mx-auto flex h-20 max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8">
          <Logo />

          <Navigation />

          <div className="hidden flex-1 md:block">
            <Search />
          </div>

          <Menu />
        </div>

        {/* Mobile Search */}
        <div className="border-t px-4 py-3 md:hidden">
          <Search />
        </div>
      </header>
    </>
  );
}