import { Link, useLocation } from "react-router-dom";
import { Home, User, LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { User as SupabaseUser } from "@supabase/supabase-js";
import { useToast } from "@/hooks/use-toast";

const Navigation = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [user, setUser] = useState<SupabaseUser | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Αποσύνδεση επιτυχής",
      description: "Τα λέμε σύντομα!",
    });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="text-xl font-editorial text-foreground" aria-label="Roni Tattoo Artist Home">
          Roni Tattoo
        </Link>
        
        <div className="flex items-center gap-1 sm:gap-3">
          <Link to="/" aria-label="View portfolio">
            <Button
              variant="ghost"
              size="sm"
              className={`gap-2 rounded-none hover:bg-secondary hover:text-foreground ${location.pathname === "/" ? "border-b border-primary" : "text-muted-foreground"}`}
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Portfolio</span>
            </Button>
          </Link>
          
          <Link to="/about" aria-label="About Roni Tattoo Artist">
            <Button
              variant="ghost"
              size="sm"
              className={`gap-2 rounded-none hover:bg-secondary hover:text-foreground ${location.pathname === "/about" ? "border-b border-primary" : "text-muted-foreground"}`}
            >
              <User className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">About</span>
            </Button>
          </Link>

          {user ? (
            <Button
              onClick={handleLogout}
              variant="ghost"
              size="sm"
              className="gap-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Αποσύνδεση</span>
            </Button>
          ) : (
            <Link to="/auth" aria-label="Login">
              <Button
                variant="ghost"
                size="sm"
                className={`gap-2 rounded-none hover:bg-secondary hover:text-foreground ${location.pathname === "/auth" ? "border-b border-primary" : "text-muted-foreground"}`}
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Σύνδεση</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
