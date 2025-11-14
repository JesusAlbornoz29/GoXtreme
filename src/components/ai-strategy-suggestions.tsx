'use client';

import { useEffect, useState, useMemo } from 'react';
import { getBusinessStrategy, type BusinessStrategyOutput } from '@/ai/flows/strategy-flow';
import { products as allProducts } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Lightbulb, Package, Tag, Zap } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export function AiStrategySuggestions() {
  const [suggestions, setSuggestions] = useState<BusinessStrategyOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const businessData = useMemo(() => {
    const products = allProducts.map(({ id, name, price, category }) => ({ id, name, price, category }));
    
    // Mock data for top selling and slow moving products
    const topSellingProducts = [
        { productId: 'deck-001', unitsSold: 150 },
        { productId: 'wheels-001', unitsSold: 120 },
        { productId: 'shoes-001', unitsSold: 90 },
    ];
    const slowMovingProducts = [
        { productId: 'hardware-001', unitsSold: 5 },
        { productId: 'bushings-001', unitsSold: 8 },
        { productId: 'pads-elbow-001', unitsSold: 12 },
    ];

    return { products, topSellingProducts, slowMovingProducts };
  }, []);

  useEffect(() => {
    async function fetchSuggestions() {
      setLoading(true);
      setError(null);
      try {
        const result = await getBusinessStrategy(businessData);
        setSuggestions(result);
      } catch (err) {
        console.error("Failed to get AI strategy suggestions:", err);
        setError("No se pudieron cargar las sugerencias de la IA. Por favor, inténtalo de nuevo más tarde.");
      } finally {
        setLoading(false);
      }
    }

    fetchSuggestions();
  }, [businessData]);

  if (loading) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="text-accent"/>
                    <span>Sugerencias Estratégicas de la IA</span>
                </CardTitle>
                <CardDescription>
                    Analizando los datos de ventas para generar recomendaciones...
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-10 w-1/3" />
                <div className="border rounded-lg p-4">
                    <Skeleton className="h-8 w-1/4 mb-4" />
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-6 w-4/5" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
  }

  if (error) {
    return (
        <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
    );
  }

  if (!suggestions) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
            <Lightbulb className="text-accent"/>
            Sugerencias Estratégicas de la IA
        </CardTitle>
        <CardDescription>
            Recomendaciones generadas por IA para optimizar tu inventario, precios y promociones.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="inventory">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="inventory"><Package className="mr-2 h-4 w-4" />Inventario</TabsTrigger>
            <TabsTrigger value="pricing"><Tag className="mr-2 h-4 w-4" />Precios</TabsTrigger>
            <TabsTrigger value="promotions"><Zap className="mr-2 h-4 w-4" />Promociones</TabsTrigger>
          </TabsList>
          
          <TabsContent value="inventory" className="mt-4">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead>Sugerencia</TableHead>
                        <TableHead>Razón</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {suggestions.inventorySuggestions.map((item) => (
                        <TableRow key={item.productId}>
                            <TableCell className="font-medium">{item.productName}</TableCell>
                            <TableCell>{item.suggestion}</TableCell>
                            <TableCell className="text-muted-foreground">{item.reason}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="pricing" className="mt-4">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead>Precio Actual</TableHead>
                        <TableHead>Precio Sugerido</TableHead>
                        <TableHead>Razón</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {suggestions.pricingSuggestions.map((item) => (
                        <TableRow key={item.productId}>
                            <TableCell className="font-medium">{item.productName}</TableCell>
                            <TableCell>${item.currentPrice.toFixed(2)}</TableCell>
                            <TableCell className="font-bold text-accent">${item.suggestedPrice.toFixed(2)}</TableCell>
                            <TableCell className="text-muted-foreground">{item.reason}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="promotions" className="mt-4">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead>Sugerencia de Promoción</TableHead>
                        <TableHead>Razón</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {suggestions.promotionSuggestions.map((item) => (
                        <TableRow key={item.productId}>
                            <TableCell className="font-medium">{item.productName}</TableCell>
                            <TableCell>{item.suggestion}</TableCell>
                            <TableCell className="text-muted-foreground">{item.reason}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
