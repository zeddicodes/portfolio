import { Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import contacts from "@/constants/contacts";

export function ContactInfo() {
  return (
    <div className="space-y-4">
      <Card className="border-border/70 bg-card/80 transition-colors hover:border-primary/40">
        <CardContent className="flex items-start gap-4 p-4 sm:p-6">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
            <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-semibold">Location</h3>
            <p className="text-muted-foreground">
              {contacts.location}, {contacts.country}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/70 bg-card/80 transition-colors hover:border-primary/40">
        <CardContent className="flex items-start gap-4 p-4 sm:p-6">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
            <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-semibold">Email</h3>
            <a
              href={`mailto:${contacts.email.primary}`}
              className="block break-words text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline sm:text-base"
            >
              {contacts.email.primary}
            </a>
            <a
              href={`mailto:${contacts.email.secondary}`}
              className="block break-words text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline sm:text-base"
            >
              {contacts.email.secondary}
            </a>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/70 bg-card/80 transition-colors hover:border-primary/40">
        <CardContent className="flex items-start gap-4 p-4 sm:p-6">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
            <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-semibold">Phone</h3>
            <a
              href={`tel:${contacts.phone.replace(/\s+/g, "")}`}
              className="block text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {contacts.phone}
            </a>
            <p className="text-muted-foreground">
              Mon–Fri, 9am–5pm WAT
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
