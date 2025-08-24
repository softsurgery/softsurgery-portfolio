// import { api } from "@/api";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";
// import { useMutation, useQuery } from "@tanstack/react-query";
// import React from "react";
// import { useUserCreateDialog } from "./modals/UserCreateSheet";
// import { toast } from "sonner";
// import { ServerErrorResponse } from "@/types";
// import { useUserStore } from "./useUserStore";
// import { useUserDeleteDialog } from "./modals/UserDeleteDialog";
// import { useRouter } from "next/router";

// interface UserPortalProps {
//   className?: string;
// }

// export const UserPortal = ({ className }: UserPortalProps) => {
//   const router = useRouter();
//   const userStore = useUserStore();
//   const { data: usersResp, refetch: refetchUsers } = useQuery({
//     queryKey: ["users"],
//     queryFn: api.user.findAll,
//   });

//   const users = React.useMemo(() => {
//     return usersResp || [];
//   }, [usersResp]);

//   const { mutate: createUser, isPending: isCreatePending } = useMutation({
//     mutationFn: async () => api.user.create(userStore.createDto),
//     onSuccess: (data) => {
//       refetchUsers();
//       userStore.reset();
//       closeCreateUserDialog();
//       toast.success("User created successfully");
//     },
//     onError: (error: ServerErrorResponse) => {
//       toast.error(error.response?.data?.error);
//     },
//   });

//   const { mutate: deleteUser, isPending: isDeletePending } = useMutation({
//     mutationFn: async () => api.user.remove(userStore.response?.id),
//     onSuccess: (data) => {
//       refetchUsers();
//       userStore.reset();
//       closeDeleteUserDialog();
//       toast.success("User deleted successfully");
//     },
//     onError: (error: ServerErrorResponse) => {
//       toast.error(error.response?.data?.error);
//     },
//   });

//   const handleCreateUser = () => {
//     createUser();
//   };

//   const { createUserDialog, openCreateUserDialog, closeCreateUserDialog } =
//     useUserCreateDialog({
//       createUser: handleCreateUser,
//       isCreatePending,
//       resetUser: userStore.reset,
//     });

//   const { deleteUserDialog, openDeleteUserDialog, closeDeleteUserDialog } =
//     useUserDeleteDialog({
//       userFullname: userStore.response?.email,
//       deleteUser,
//       isDeletePending,
//       reset: userStore.reset,
//     });

//   return (
//     <div className={cn("space-y-6", className)}>
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl text-primary">&gt; User Management</h2>
//         <Button
//           className="bg-primary text-primary-foreground hover:bg-primary/80"
//           onClick={openCreateUserDialog}
//         >
//           + New User
//         </Button>
//       </div>
//       <div className="flex flex-col gap-4">
//         {users.map((user) => (
//           <div
//             key={user.id}
//             className="flex items-center justify-between p-4 bg-card rounded hover:border-primary/40 transition-all"
//           >
//             <div className="space-y-1">
//               <div className="flex items-center gap-4">
//                 <span className="text-primary font-bold">{user.email}</span>
//                 <Badge variant={"outline"}>{user.role}</Badge>
//               </div>
//               <p className="text-sm text-muted-foreground">
//                 URL:{" "}
//                 <a
//                   href={`${window.location.origin}/${user.id}`}
//                   className="text-primary"
//                 >
//                   {`${window.location.origin}/${user.id}`}
//                 </a>
//               </p>
//               <p className="text-sm text-muted-foreground">
//                 Description:{" "}
//                 {user.description ? (
//                   <span>{user.description}</span>
//                 ) : (
//                   <span className="text-muted-foreground">No description</span>
//                 )}
//               </p>
//             </div>
//             <div className="flex gap-2">
//               <Button
//                 variant="default"
//                 onClick={() => router.push(`/admin/users/${user.id}`)}
//               >
//                 Edit
//               </Button>
//               <Button
//                 variant="destructive"
//                 onClick={() => {
//                   userStore.setNested("response", user);
//                   openDeleteUserDialog();
//                 }}
//               >
//                 Delete
//               </Button>
//             </div>
//           </div>
//         ))}
//       </div>
//       {createUserDialog}
//       {deleteUserDialog}
//     </div>
//   );
// };

import React from "react";
import { cn } from "@/lib/utils";
import { api } from "@/api";
import { useRouter } from "next/router";
import { useUserColumns } from "./columns";
import { DataTableConfig } from "@/components/shared/data-table/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useUserStore } from "./useUserStore";
import { useDebounce } from "@/hooks/useDebounce";
import { user } from "@/api/user";
import { toast } from "sonner";
import { ServerErrorResponse, User } from "@/types";
import { DataTable } from "@/components/shared/data-table/data-table";
import { useUserDeleteDialog } from "./modals/UserDeleteDialog";

interface UserPortalProps {
  className?: string;
}

export const UserPortal = ({ className }: UserPortalProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const userStore = useUserStore();

  const [page, setPage] = React.useState(1);
  const { value: debouncedPage, loading: paging } = useDebounce<number>(
    page,
    500
  );

  const [size, setSize] = React.useState(10);
  const { value: debouncedSize, loading: resizing } = useDebounce<number>(
    size,
    500
  );

  const [sortDetails, setSortDetails] = React.useState({
    order: true,
    sortKey: "id",
  });
  const { value: debouncedSortDetails, loading: sorting } = useDebounce<
    typeof sortDetails
  >(sortDetails, 500);

  const [searchTerm, setSearchTerm] = React.useState("");
  const { value: debouncedSearchTerm, loading: searching } =
    useDebounce<string>(searchTerm, 500);

  const {
    data: usersResponse,
    isFetching: isUsersPending,
    refetch: refetchUsers,
  } = useQuery({
    queryKey: [
      "users",
      debouncedPage,
      debouncedSize,
      debouncedSortDetails.order,
      debouncedSortDetails.sortKey,
      debouncedSearchTerm,
    ],
    queryFn: () =>
      api.user.findPaginated({
        page: debouncedPage.toString(),
        size: debouncedSize.toString(),
        sort: `${debouncedSortDetails.sortKey}:${
          debouncedSortDetails.order ? "ASC" : "DESC"
        }`,
        search: debouncedSearchTerm,
      }),
  });

  const users = React.useMemo(() => {
    if (!usersResponse) return [];
    return usersResponse.data;
  }, [usersResponse]);

  // const { mutate: createUser, isPending: isCreatePending } = useMutation({
  //   mutationFn: () => api.user.create(userStore.createDto),
  //   onSuccess: () => {
  //     toast("User created successfully");
  //     closeCreateUserSheet();
  //     userStore.reset();
  //     refetchUsers();
  //   },
  //   onError: (error: ServerErrorResponse) => {
  //     toast.error(error.response?.data?.error);
  //   },
  // });

  const { mutate: deleteUser, isPending: isDeletionPending } = useMutation({
    mutationFn: (id?: string) => api.user.remove(id),
    onSuccess: () => {
      closeDeleteUserDialog();
      userStore.reset();
      toast("User deleted successfully");
      refetchUsers();
    },
    onError: (error) => toast(error.message),
  });

  // const handleReset = () => {
  //   userStore.reset();
  // };

  // const { createUserSheet, openCreateUserSheet, closeCreateUserSheet } =
  //   useUserCreateSheet({
  //     createUser,
  //     isCreatePending,
  //     resetUser: handleReset,
  //   });

  // const { updateUserSheet, openUpdateUserSheet, closeUpdateUserSheet } =
  //   useUserUpdateSheet({
  //     updateUser: handleUpdateSubmit,
  //     isUpdatePending,
  //     resetUser: handleReset,
  //   });

  const { deleteUserDialog, openDeleteUserDialog, closeDeleteUserDialog } =
    useUserDeleteDialog({
      identifier: userStore.response?.email,
      deleteUser: () => deleteUser(userStore.response?.id),
      isDeletePending: isDeletionPending,
    });

  const context: DataTableConfig<User> = {
    singularName: "User",
    pluralName: "Users",
    inspectCallback: (entity: User) =>
      router.push(`/user-management/users/${entity.id}`),
    // createCallback: openCreateUserSheet,
    // updateCallback: openUpdateUserSheet,
    deleteCallback: openDeleteUserDialog,
    //search, filtering, sorting & paging
    searchTerm,
    setSearchTerm,
    page,
    totalPageCount: usersResponse?.meta.pageCount || 0,
    setPage,
    size,
    setSize,
    order: sortDetails.order,
    sortKey: sortDetails.sortKey,
    setSortDetails: (order: boolean, sortKey: string) =>
      setSortDetails({ order, sortKey }),
    targetEntity: (user: User) => {
      userStore.set("response", user);
    },
  };

  const columns = useUserColumns(context);

  const isPending =
    isUsersPending || paging || resizing || searching || sorting;

  return (
    <div className={cn("flex flex-col flex-1 overflow-hidden", className)}>
      <DataTable
        className="flex flex-col flex-1 overflow-auto p-1"
        containerClassName="overflow-auto"
        columns={columns}
        data={users}
        context={context}
        isPending={isPending}
      />
      {deleteUserDialog}
      {/* {createUserSheet}
      {updateUserSheet}
     
      {activateUserDialog}
      {deactivateUserDialog}
      {approveUserDialog}
      {disapproveUserDialog} */}
    </div>
  );
};
