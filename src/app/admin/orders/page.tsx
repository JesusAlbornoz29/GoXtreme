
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

const mockOrders = [
  {
    id: "ORD001",
    customer: "John Doe",
    date: "2023-10-26",
    total: 124.99,
    status: "Enviado",
  },
  {
    id: "ORD002",
    customer: "Jane Smith",
    date: "2023-10-25",
    total: 80.00,
    status: "Procesando",
  },
  {
    id: "ORD003",
    customer: "Mike Johnson",
    date: "2023-10-25",
    total: 25.00,
    status: "Entregado",
  },
  {
    id: "ORD004",
    customer: "Emily White",
    date: "2023-10-24",
    total: 59.99,
    status: "Enviado",
  },
   {
    id: "ORD005",
    customer: "Chris Green",
    date: "2023-10-23",
    total: 140.00,
    status: "Cancelado",
  },
]

type Order = typeof mockOrders[0];
type SortKey = keyof Order;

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
            earnings[order.date] = (earnings[order.date] || 0) + order.total;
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
                    <span>{date}</span>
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
                    <Button variant="ghost" onClick={() => requestSort('customer')}>
                        Cliente <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
                <TableHead>
                    <Button variant="ghost" onClick={() => requestSort('date')}>
                        Fecha <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
                <TableHead>
                    <Button variant="ghost" onClick={() => requestSort('status')}>
                        Estado <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
                <TableHead className="text-right">
                    <Button variant="ghost" onClick={() => requestSort('total')}>
                        Total <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.date}</TableCell>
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
                  <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    )
  }
