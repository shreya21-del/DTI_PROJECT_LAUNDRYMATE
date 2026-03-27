import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, Filter, Eye } from "lucide-react"
import Link from "next/link"

const orders = [
  {
    id: "ORD-001",
    date: "Mar 15, 2026",
    service: "Wash & Fold",
    items: 12,
    status: "Completed",
    price: "$24.99",
  },
  {
    id: "ORD-002",
    date: "Mar 12, 2026",
    service: "Dry Clean",
    items: 5,
    status: "In Progress",
    price: "$45.00",
  },
  {
    id: "ORD-003",
    date: "Mar 10, 2026",
    service: "Iron Only",
    items: 8,
    status: "Pending",
    price: "$15.00",
  },
  {
    id: "ORD-004",
    date: "Mar 08, 2026",
    service: "Wash & Fold",
    items: 15,
    status: "Completed",
    price: "$32.50",
  },
  {
    id: "ORD-005",
    date: "Mar 05, 2026",
    service: "Dry Clean",
    items: 7,
    status: "Completed",
    price: "$55.00",
  },
  {
    id: "ORD-006",
    date: "Mar 02, 2026",
    service: "Wash & Fold",
    items: 20,
    status: "Completed",
    price: "$42.00",
  },
  {
    id: "ORD-007",
    date: "Feb 28, 2026",
    service: "Iron Only",
    items: 10,
    status: "Completed",
    price: "$18.50",
  },
  {
    id: "ORD-008",
    date: "Feb 25, 2026",
    service: "Dry Clean",
    items: 3,
    status: "Completed",
    price: "$28.00",
  },
]

function getStatusBadge(status: string) {
  switch (status) {
    case "Completed":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>
    case "In Progress":
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">In Progress</Badge>
    case "Pending":
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export default function OrdersPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Orders</h1>
        <p className="text-muted-foreground">View and track all your laundry orders.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>Order History</CardTitle>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search orders..."
                  className="w-full pl-10 sm:w-48"
                />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-full sm:w-36">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Orders</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>{order.service}</TableCell>
                  <TableCell>{order.items} pcs</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell>{order.price}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/dashboard/orders/${order.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
