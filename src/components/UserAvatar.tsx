import React from "react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/hooks/useProfile";

const UserAvatar: React.FC<{ size?: "sm" | "md" }> = ({ size = "sm" }) => {
  const navigate = useNavigate();
  const { data: profile } = useProfile();
  const dim = size === "sm" ? "h-7 w-7" : "h-8 w-8";

  return (
    <Button
      size="sm"
      variant="ghost"
      className={`${dim} p-0 rounded-full overflow-hidden`}
      onClick={() => navigate("/profile")}
    >
      {profile?.avatar_url ? (
        <img
          src={profile.avatar_url}
          alt={profile.display_name || "Avatar"}
          className="h-full w-full object-cover rounded-full"
        />
      ) : (
        <User className="h-3.5 w-3.5" />
      )}
    </Button>
  );
};

export default UserAvatar;
