import logoFimm from "../../../assets/logo.svg"

export function Header() {
    return (
        <header className="py-4 flex items-center bg-blue-500">
         <img src={logoFimm} className="h-10 opacity-80" />
        </header>
    );
  }
  