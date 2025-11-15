'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, ShoppingBag, TrendingDown, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

// Mock data - in a real app, this would come from your database
const salesData = [
  { date: '2024-07-01', sales: 4200 },
  { date: '2024-07-02', sales: 3500 },
  { date: '2024-07-03', sales: 5100 },
  { date: '2024-07-04', sales: 4800 },
  { date: '2024-07-05', sales: 6200 },
  { date: '2024-07-06', sales: 8100 },
  { date: '2024-07-07', sales: 7600 },
];

const annualSalesData = [
    { month: 'Ene', sales: 30000 }, { month: 'Feb', sales: 28000 }, { month: 'Mar', sales: 32000 },
    { month: 'Abr', sales: 35000 }, { month: 'May', sales: 40000 }, { month: 'Jun', sales: 38000 },
    { month: 'Jul', sales: 42000 }, { month: 'Ago', sales: 45000 }, { month: 'Sep', sales: 50000 },
    { month: 'Oct', sales: 55000 }, { month: 'Nov', sales: 60000 }, { month: 'Dic', sales: 75000 },
];

const lastAnnualSalesData = [
    { month: 'Ene', sales: 25000 }, { month: 'Feb', sales: 30000 }, { month: 'Mar', sales: 28000 },
    { month: 'Abr', sales: 32000 }, { month: 'May', sales: 38000 }, { month: 'Jun', sales: 36000 },
    { month: 'Jul', sales: 40000 }, { month: 'Ago', sales: 42000 }, { month: 'Sep', sales: 48000 },
    { month: 'Oct', sales: 52000 }, { month: 'Nov', sales: 58000 }, { month: 'Dic', sales: 70000 },
];

const topProducts = [
  { id: 'deck-001', name: 'Nebula Pro Deck', sales: 150 },
  { id: 'wheels-001', name: 'Vortex Swirl Wheels', sales: 120 },
  { id: 'shoes-001', name: 'Vulcanized Skate Shoes', sales: 90 },
  { id: 'hoodie-001', name: 'GoXtreme Classic Hoodie', sales: 85 },
  { id: 'trucks-001', name: 'Titanium Light Trucks', sales: 70 },
];

export default function AdminDashboardPage() {
    
    const totalRevenue = useMemo(() => salesData.reduce((acc, curr) => acc + curr.sales, 0), []);
    const totalSales = useMemo(() => topProducts.reduce((acc, curr) => acc + curr.sales, 0), []);
    const todaySales = salesData[salesData.length - 1].sales;

    const annualRevenue = useMemo(() => annualSalesData.reduce((acc, curr) => acc + curr.sales, 0), []);
    const lastAnnualRevenue = useMemo(() => lastAnnualSalesData.reduce((acc, curr) => acc + curr.sales, 0), []);
    const annualRevenueChange = useMemo(() => {
        if (lastAnnualRevenue === 0) return 0;
        return ((annualRevenue - lastAnnualRevenue) / lastAnnualRevenue) * 100;
    }, [annualRevenue, lastAnnualRevenue]);

    return (
        <div className="space-y-8">
            <h1 className="hidden md:block text-4xl font-headline font-bold text-accent">
                Dashboard
            </h1>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ganancia Total (Semana)</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">+20.1% que el mes pasado</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ventas (Unidades)</CardTitle>
                        <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+{totalSales}</div>
                        <p className="text-xs text-muted-foreground">+180.1% que el mes pasado</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ventas de Hoy</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${todaySales.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">vs. ayer</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Ganancia Anual</CardTitle>
                        {annualRevenueChange >= 0 ? 
                            <TrendingUp className="h-4 w-4 text-emerald-500" /> : 
                            <TrendingDown className="h-4 w-4 text-red-500" />
                        }
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${annualRevenue.toLocaleString()}</div>
                        <p className={cn("text-xs", annualRevenueChange >= 0 ? "text-emerald-500" : "text-red-500")}>
                            {annualRevenueChange >= 0 ? '+' : ''}{annualRevenueChange.toFixed(1)}% vs. año anterior
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Ventas de la Última Semana</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={salesData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                <XAxis 
                                    dataKey="date" 
                                    tickFormatter={(tick) => new Date(tick).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' })}
                                    stroke="hsl(var(--muted-foreground))"
                                    fontSize={12}
                                />
                                <YAxis 
                                    stroke="hsl(var(--muted-foreground))"
                                    fontSize={12}
                                    tickFormatter={(value) => `$${value/1000}k`}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--background))',
                                        borderColor: 'hsl(var(--border))'
                                    }}
                                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                                />
                                <Bar dataKey="sales" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Top 5 Productos Más Vendidos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-lg border overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Producto</TableHead>
                                        <TableHead className="text-right">Ventas</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {topProducts.map((product) => (
                                        <TableRow key={product.id}>
                                            <TableCell className="font-medium">{product.name}</TableCell>
                                            <TableCell className="text-right">
                                                <Badge variant="secondary">{product.sales}</Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
