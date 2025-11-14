
'use client';

import { useState, useMemo }from "react";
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
import { Order } from "@/lib/types";
import { products } from "@/lib/data";

const mockOrders: Order[] = [
  {
    id: "ORD001",
    userId: "user-1",
    customerName: "John Doe",
    orderDate: "2023-10-26T10:00:00Z",
    totalAmount: 124.99,
    status: "Enviado",
    items: [
        { ...products[0], quantity: 1, videoUrl: products[0].videoUrl || '' },
        { ...products[3], quantity: 1, videoUrl: products[3].videoUrl || '' },
    ]
  },
  {
    id: "ORD002",
    userId: "user-2",
    customerName: "Jane Smith",
    orderDate: "2023-10-25T11:30:00Z",
    totalAmount: 80.00,
    status: "Procesando",
    items: [
        { ...products[6], quantity: 1, videoUrl: products[6].videoUrl || '' },
    ]
  },
  {
    id: "ORD003",
    userId: "user-3",
    customerName: "Mike Johnson",
    orderDate: "2023-10-25T14:00:00Z",
    totalAmount: 25.00,
    status: "Entregado",
    items: [
        { ...products[7], quantity: 1, videoUrl: products[7].videoUrl || '' },
    ]
  },
  {
    id: "ORD004",
    userId: "user-4",
    customerName: "Emily White",
    orderDate: "2023-10-24T09:00:00Z",
    totalAmount: 59.99,
    status: "Enviado",
    items: [
        { ...products[1], quantity: 1, videoUrl: products[1].videoUrl || '' },
    ]
  },
   {
    id: "ORD005",
    userId: "user-5",
    customerName: "Chris Green",
    orderDate: "2023-10-23T16:45:00Z",
    totalAmount: 140.00,
    status: "Cancelado",
    items: [
        { ...products[5], quantity: 1, videoUrl: products[5].videoUrl || '' },
        { ...products[4], quantity: 1, videoUrl: products[4].videoUrl || '' },
    ]
  },
]


type SortKey = keyof Omit<Order, 'items' | 'userId'>;

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Order[]>(mockOrders);
    const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: 'ascending' | 'descending' } | null>(null);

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
        <h1 className="text-4xl font-headline font-bold text-accent">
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

        <div className="rounded-lg border">
          <Table>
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
              {sortedOrders.map((order) => (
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
