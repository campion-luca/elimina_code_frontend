import logo from "@/assets/logo-AMAG-svg.svg";

export function Header() {
    return (
        <header className="flex items-center bg-white">
            <img src={logo} alt="CADF logo" className="max-h-[100px] pl-5" />
        </header>
    );
  }
  