import Link from "next/link"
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
import { Package, Clock, CheckCircle, Plus } from "lucide-react"

const stats = [
  {
    title: "Total Orders",
    value: "24",
    icon: Package,
    description: "All time orders",
  },
  {
    title: "Pending",
    value: "3",
    icon: Clock,
    description: "Awaiting pickup",
  },
  {
    title: "Completed",
    value: "21",
    icon: CheckCircle,
    description: "Successfully delivered",
  },
]

const recentOrders = [
  {
    id: "ORD-001",
    date: "Mar 15, 2026",
    service: "Wash & Fold",
    status: "Completed",
    price: "$24.99",
  },
  {
    id: "ORD-002",
    date: "Mar 12, 2026",
    service: "Dry Clean",
    status: "In Progress",
    price: "$45.00",
  },
  {
    id: "ORD-003",
    date: "Mar 10, 2026",
    service: "Iron Only",
    status: "Pending",
    price: "$15.00",
  },
  {
    id: "ORD-004",
    date: "Mar 08, 2026",
    service: "Wash & Fold",
    status: "Completed",
    price: "$32.50",
  },
  {
    id: "ORD-005",
    date: "Mar 05, 2026",
    service: "Dry Clean",
    status: "Completed",
    price: "$55.00",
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

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back, John!</h1>
          <p className="text-muted-foreground">
            {"Here's an overview of your laundry activity."}
          </p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/dashboard/book">
            <Plus className="h-4 w-4" />
            Book Pickup
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Orders</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/orders">View All</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>{order.service}</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell className="text-right">{order.price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
