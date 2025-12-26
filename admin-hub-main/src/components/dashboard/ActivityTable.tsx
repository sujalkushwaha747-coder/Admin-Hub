import { Card } from './Cards';
import { recentActivity } from '@/data/mockData';

export function ActivityTable() {
  return (
    <Card title="Recent Activity" description="Latest actions across the platform">
      <div className="space-y-4">
        {recentActivity.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center justify-between py-3 border-b border-border last:border-0"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-sm">
                {activity.user.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium">
                  <span className="text-foreground">{activity.user}</span>
                  <span className="text-muted-foreground"> {activity.action} </span>
                  <span className="text-foreground">{activity.target}</span>
                </p>
              </div>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {activity.timestamp}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
