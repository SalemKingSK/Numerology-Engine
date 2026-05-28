import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ProfileGenerator } from "@/components/profile-generator";

function App() {
  return (
    <TooltipProvider>
      <div className="min-h-screen px-4 py-6 flex flex-col justify-center">
        <main className="w-full max-w-[420px] mx-auto">
          <ProfileGenerator />
        </main>
      </div>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
