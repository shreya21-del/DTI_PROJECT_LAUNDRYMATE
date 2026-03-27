"use client"

import { useState } from "react"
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, Filter, MoreHorizontal, Pencil, Trash2, Eye } from "lucide-react"

const orders = [
  {
    id: "ORD-2847",
    user: "Sarah Johnson",
    email: "sarah@example.com",
    service: "Wash & Fold",
    items: 15,
    status: "Pending",
    price: "$45.00",
    date: "Mar 20, 2026",
  },
  {
    id: "ORD-2846",
    user: "Michael Chen",
    email: "michael@example.com",
    service: "Dry Clean",
    items: 8,
    status: "In Progress",
    price: "$78.50",
    date: "Mar 20, 2026",
  },
  {
    id: "ORD-2845",
    user: "Emily Davis",
    email: "emily@example.com",
    service: "Iron Only",
    items: 12,
    status: "Completed",
    price: "$22.00",
    date: "Mar 19, 2026",
  },
  {
    id: "ORD-2844",
    user: "James Wilson",
    email: "james@example.com",
    service: "Wash & Fold",
    items: 20,
    status: "In Progress",
    price: "$35.00",
    date: "Mar 19, 2026",
  },
  {
    id: "ORD-2843",
    user: "Lisa Anderson",
    email: "lisa@example.com",
    service: "Dry Clean",
    items: 10,
    status: "Completed",
    price: "$92.00",
    date: "Mar 18, 2026",
  },
  {
    id: "ORD-2842",
    user: "David Brown",
    email: "david@example.com",
    service: "Wash & Fold",
    items: 18,
    status: "Pending",
    price: "$54.00",
    date: "Mar 18, 2026",
  },
  {
    id: "ORD-2841",
    user: "Jennifer Lee",
    email: "jennifer@example.com",
    service: "Iron Only",
    items: 25,
    status: "Completed",
    price: "$37.50",
    date: "Mar 17, 2026",
  },
  {
    id: "ORD-2840",
    user: "Robert Taylor",
    email: "robert@example.com",
    service: "Dry Clean",
    items: 6,
    status: "Completed",
    price: "$68.00",
    date: "Mar 17, 2026",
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

export default function AdminOrdersPage() {
  const [selectedStatus, setSelectedStatus] = useState("all")

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Manage Orders</h1>
        <p className="text-muted-foreground">View and manage all customer orders.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>All Orders</CardTitle>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search orders..."
                  className="w-full pl-10 sm:w-48"
                />
              </div>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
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
                <TableHead>Customer</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{order.user}</div>
                      <div className="text-xs text-muted-foreground">{order.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>{order.service}</TableCell>
                  <TableCell>{order.items} pcs</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell>{order.price}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2">
                          <Eye className="h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <Pencil className="h-4 w-4" />
                          Update Status
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-destructive">
                          <Trash2 className="h-4 w-4" />
                          Delete Order
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
