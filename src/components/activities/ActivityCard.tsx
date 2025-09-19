import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Award, Trophy, BookOpen, Users, Briefcase } from "lucide-react";

interface ActivityCardProps {
  activity: {
    id: string;
    title: string;
    description: string;
    date: string;
    type: "conference" | "certification" | "competition" | "workshop" | "club" | "internship";
    credits: number;
    status: "verified" | "pending" | "draft";
  };
}

const typeIcons = {
  conference: Calendar,
  certification: Award,
  competition: Trophy,
  workshop: BookOpen,
  club: Users,
  internship: Briefcase,
};

const typeColors = {
  conference: "text-primary",
  certification: "text-status-verified",
  competition: "text-eduvault-secondary",
  workshop: "text-status-pending",
  club: "text-eduvault-primary",
  internship: "text-status-verified",
};

const statusStyles = {
  verified: "bg-status-verified text-white",
  pending: "bg-status-pending text-white",
  draft: "bg-muted text-muted-foreground",
};

export const ActivityCard = ({ activity }: ActivityCardProps) => {
  const Icon = typeIcons[activity.type];
  
  return (
    <Card className="bg-card border-border hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start space-x-3">
            <div className={`p-2 rounded-lg bg-muted/50 ${typeColors[activity.type]}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">{activity.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">{activity.description}</p>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>{activity.date}</span>
                <Badge variant="outline" className="capitalize">
                  {activity.type}
                </Badge>
                <span>{activity.credits} credits</span>
              </div>
            </div>
          </div>
          <Badge className={statusStyles[activity.status]}>
            {activity.status === "verified" && "✓ verified"}
            {activity.status === "pending" && "⏳ pending"}
            {activity.status === "draft" && "📝 draft"}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};