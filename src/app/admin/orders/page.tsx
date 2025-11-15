
'use client';

import { useState, useMemo } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Order, Product } from "@/lib/types";
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminOrdersPage() {
    const firestore = useFirestore();
    const productsQuery = useMemoFirebase(() => collection(firestore, 'products'), [firestore]);
    const { data: products, isLoading: isLoadingProducts } = useCollection<Product>(productsQuery);
    
    const mockOrders: Order[] = useMemo(() => {
        if (!products || products.length < 8) return [];
        return [
          {
            id: "ORD001",
            userId: "user-1",
            customerName: "John Doe",
            orderDate: "2023-10-26T10:00:00Z",
            totalAmount: products[0].price + products[3].price,
            status: "Enviado",
            items: [
                { ...products[0], quantity: 1 },
                { ...products[3], quantity: 1 },
            ]
          },
          {
            id: "ORD002",
            userId: "user-2",
            customerName: "Jane Smith",
            orderDate: "2023-10-25T11:30:00Z",
            totalAmount: products[6].price,
            status: "Procesando",
            items: [
                { ...products[6], quantity: 1 },
            ]
          },
          {
            id: "ORD003",
            userId: "user-3",
            customerName: "Mike Johnson",
            orderDate: "2023-10-25T14:00:00Z",
            totalAmount: products[7].price,
            status: "Entregado",
            items: [
                { ...products[7], quantity: 1 },
            ]
          },
          {
            id: "ORD004",
            userId: "user-4",
            customerName: "Emily White",
            orderDate: "2023-10-24T09:00:00Z",
            totalAmount: products[1].price,
            status: "Enviado",
            items: [
                { ...products[1], quantity: 1 },
            ]
          },
           {
            id: "ORD005",
            userId: "user-5",
            customerName: "Chris Green",
            orderDate: "2023-10-23T16:45:00Z",
            totalAmount: products[5].price + products[4].price,
            status: "Cancelado",
            items: [
                { ...products[5], quantity: 1 },
                { ...products[4], quantity: 1 },
            ]
          },
        ]
    }, [products]);


    const [orders, setOrders] = useState<Order[]>([]);
    const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: 'ascending' | 'descending' } | null>(null);
    
    useMemo(() => {
        setOrders(mockOrders);
    }, [mockOrders]);


    type SortKey = keyof Omit<Order, 'items' | 'userId'>;

    const sortedOrders = useMemo(() => {
        let sortableItems = [...orders];
        if (sortConfig !== null) {
          sortableItems.sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
              return sortConfig.direction === 'ascending' ? -1 : 1;
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
              return sortConfig.direction === 'ascending' ? 1 : -1;
            }
            return 0;
          });
        }
        return sortableItems;
      }, [orders, sortConfig]);

    const requestSort = (key: SortKey) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
          direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const dailyEarnings = useMemo(() => {
        const earnings: Record<string, number> = {};
        orders.forEach(order => {
          if (order.status === 'Entregado' || order.status === 'Enviado') {
            const date = new Date(order.orderDate).toISOString().split('T')[0];
            earnings[date] = (earnings[date] || 0) + order.totalAmount;
          }
        });
        return earnings;
    }, [orders]);

    return (
      <div className="space-y-8">
        <h1 className="text-3xl sm:text-4xl font-headline font-bold text-accent">
          Gestión de Órdenes
        </h1>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Ganancia Total</CardTitle>
                    <span className="text-muted-foreground">$</span>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${Object.values(dailyEarnings).reduce((a, b) => a + b, 0).toFixed(2)}</div>
                </CardContent>
            </Card>
        </div>
        
        <Card>
            <CardHeader>
                <CardTitle>Ganancias por Día</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                {Object.entries(dailyEarnings).map(([date, total]) => (
                    <div key={date} className="flex justify-between">
                    <span>{new Date(date).toLocaleDateString('es-ES')}</span>
                    <span className="font-bold">${total.toFixed(2)}</span>
                    </div>
                ))}
                </div>
            </CardContent>
        </Card>

        <div className="rounded-lg border overflow-x-auto">
          <Table className="min-w-[800px]">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">
                    <Button variant="ghost" onClick={() => requestSort('id')}>
                        ID de Orden <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
                <TableHead>
                    <Button variant="ghost" onClick={() => requestSort('customerName')}>
                        Cliente <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
                <TableHead>
                    <Button variant="ghost" onClick={() => requestSort('orderDate')}>
                        Fecha <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
                <TableHead>
                    <Button variant="ghost" onClick={() => requestSort('status')}>
                        Estado <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
                <TableHead className="text-right">
                    <Button variant="ghost" onClick={() => requestSort('totalAmount')}>
                        Total <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoadingProducts ? (
                [...Array(5)].map((_, i) => (
                    <TableRow key={i}>
                        <TableCell colSpan={5}>
                            <Skeleton className="h-8 w-full"/>
                        </TableCell>
                    </TableRow>
                ))
              ) : sortedOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>{new Date(order.orderDate).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant={
                        order.status === 'Enviado' ? 'secondary' :
                        order.status === 'Procesando' ? 'default' :
                        order.status === 'Entregado' ? 'outline' :
                        'destructive'
                    }>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">${order.totalAmount.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    )
  }

    
