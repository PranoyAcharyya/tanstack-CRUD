"use client";
import { useAdminnews, useStatuschange } from "@/hooks/useNews";
import { initialState, tableReducer } from "@/reducer/table.reducer";
import { useRouter } from "next/navigation";
import { useReducer, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import NewsForm from "@/components/dialogForm/NewsForm";



const Admin = () => {

  const [open,setOpen] = useState(false);
  const [editData,setEditData] = useState(null);

  const router = useRouter();

  const [state, dispatch] = useReducer(tableReducer, initialState);

  let params = {
    page: state.page,
    limit: state.limit,
    category: state.category,
  };

  const { data, isLoading } = useAdminnews(params);

  const { mutate } = useStatuschange();

  console.log("data from admin page", data);

  return (
    <div>
      <div>
        <h4>Admin Dashboard</h4>
        <Button onClick={() => setOpen(!open)} >Add Article</Button>
        <NewsForm open={open} onClose={()=>setOpen(false)} news={editData}/>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Title</TableHead>
            <TableHead>category</TableHead>
            <TableHead>status</TableHead>
            <TableHead className="text-right">actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <p>loading</p>
          ) : (
            data?.data?.map((artcile: any) => (
              <TableRow key={artcile?._id}>
                <TableCell className="font-medium">{artcile?.title}</TableCell>
                <TableCell>{artcile.category}</TableCell>
                <TableCell>
                  <Switch
                    checked={artcile.isPublished}
                    onCheckedChange={() => mutate(artcile._id)}
                  />
                </TableCell>
                <TableCell className="text-right">
                  <Button onClick={()=>{
                    setEditData(artcile);
                    setOpen(true);
                  }}>Edit</Button>
                  
                  <Button>Delete</Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      <Pagination>
        <PaginationContent>
          <PaginationItem onClick={() => dispatch({ type: "PREV-PAGE" })}>
            <PaginationPrevious />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">
              {data?.pagination?.page} of {data?.pagination?.totalPages}
            </PaginationLink>
          </PaginationItem>
          <PaginationItem onClick={() => dispatch({ type: "NEXT-PAGE" })}>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};

export default Admin;
