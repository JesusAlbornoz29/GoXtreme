import { stores } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function StoreLocatorPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold text-accent sm:text-5xl md:text-6xl">
          Encuentra una Tienda GoXtreme
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Visítanos en persona y siente el equipo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {stores.map((store) => (
          <Card key={store.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{store.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow space-y-4 text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 flex-shrink-0 text-accent" />
                <div>
                  <p>{store.address}</p>
                  <p>{store.city}, {store.zip}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 text-accent" />
                <p>{store.phone}</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 mt-1 flex-shrink-0 text-accent" />
                <p>{store.hours}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
