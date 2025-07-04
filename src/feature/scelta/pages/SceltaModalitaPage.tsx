import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function SceltaModalitaPage() {
  const navigate = useNavigate();

  const handleScelta = (modalita: "totem" | "tv") => {
    localStorage.setItem("modalita", modalita);
    if (modalita === "totem") navigate("/totem");
    else navigate("/tv");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-md p-6 shadow-2xl rounded-2xl">
        <CardContent className="text-center space-y-6">
          <h1 className="text-2xl font-bold">Scegli la modalità</h1>
          <p className="text-muted-foreground">
            Seleziona come vuoi usare il dispositivo
          </p>
          <div className="flex justify-center gap-6 pt-4">
            <Button
              variant="default"
              size="lg"
              className="w-32"
              onClick={() => handleScelta("totem")}
            >
              Totem
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="w-32"
              onClick={() => handleScelta("tv")}
            >
              TV
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
