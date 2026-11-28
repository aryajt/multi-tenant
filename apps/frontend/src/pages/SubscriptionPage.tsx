import { useQuery } from '@tanstack/react-query';
import { tenantApi } from '../api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Check, CreditCard } from 'lucide-react';

export function SubscriptionPage() {
  const { data: subscription, isLoading: subLoading } = useQuery({
    queryKey: ['tenant', 'subscription'],
    queryFn: () => tenantApi.getSubscription(),
  });

  const { data: features, isLoading: featuresLoading } = useQuery({
    queryKey: ['tenant', 'features'],
    queryFn: () => tenantApi.getFeatures(),
  });

  if (subLoading || featuresLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner />
      </div>
    );
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Subscription</h1>
        <p className="text-muted-foreground">
          Manage your subscription and billing
        </p>
      </div>

      {/* Current Plan */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">
                {subscription?.plan.name || 'No Active Plan'}
              </CardTitle>
              <CardDescription className="mt-2">
                {subscription?.plan.description || 'You are not subscribed to any plan'}
              </CardDescription>
            </div>
            {subscription && (
              <Badge
                variant={subscription.status === 'ACTIVE' ? 'default' : 'secondary'}
                className="text-sm"
              >
                {subscription.status}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {subscription ? (
            <>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold">
                  ${subscription.plan.price}
                </span>
                <span className="text-muted-foreground">
                  / {subscription.plan.billingInterval === 'MONTHLY' ? 'month' : 'year'}
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-sm text-muted-foreground">Started</p>
                  <p className="font-medium">{formatDate(subscription.startDate)}</p>
                </div>
                {subscription.endDate && (
                  <div>
                    <p className="text-sm text-muted-foreground">Ends</p>
                    <p className="font-medium">{formatDate(subscription.endDate)}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Billing Cycle</p>
                  <p className="font-medium capitalize">
                    {subscription.plan.billingInterval.toLowerCase()}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button variant="outline">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Manage Billing
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">
                You don't have an active subscription
              </p>
              <Button>Browse Plans</Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Features */}
      <Card>
        <CardHeader>
          <CardTitle>Included Features</CardTitle>
          <CardDescription>
            Features available in your current plan
          </CardDescription>
        </CardHeader>
        <CardContent>
          {features && features.length > 0 ? (
            <div className="grid gap-3 md:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature.key}
                  className="flex items-start gap-3 p-4 border rounded-lg"
                >
                  <div className="p-1 bg-primary/10 rounded">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium">{feature.name}</p>
                      <Badge variant="outline" className="font-mono text-xs">
                        {feature.key}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                No features available in your current plan
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Usage Stats (Placeholder) */}
      <Card>
        <CardHeader>
          <CardTitle>Usage</CardTitle>
          <CardDescription>
            Your current usage statistics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground">Projects</p>
              <p className="text-2xl font-bold">-</p>
              <p className="text-xs text-muted-foreground">Unlimited</p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground">Team Members</p>
              <p className="text-2xl font-bold">-</p>
              <p className="text-xs text-muted-foreground">Unlimited</p>
            </div>
            <div className="p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground">Storage</p>
              <p className="text-2xl font-bold">-</p>
              <p className="text-xs text-muted-foreground">Unlimited</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
