import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
  import { Badge } from "@/components/ui/badge"
  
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
  
  export default function AdminOrdersPage() {
    return (
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-headline font-bold text-accent mb-8">
          Gestión de Órdenes
        </h1>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">ID de Orden</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockOrders.map((order) => (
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
  