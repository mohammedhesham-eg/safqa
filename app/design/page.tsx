import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DesignPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 p-8">
      <h1 className="text-2xl font-semibold">Design preview</h1>
      <div className="flex flex-wrap gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="destructive">Delete</Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge>Overpriced</Badge>
        <Badge variant="secondary">Bargain</Badge>
        <Badge variant="outline">Below value</Badge>
      </div>
      <div className="space-y-2">
        <Label htmlFor="demo">Field name</Label>
        <Input id="demo" placeholder="Type something" />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Card</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">Text inside the card.</CardContent>
      </Card>
    </div>
  );
}
