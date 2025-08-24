import { UserManager } from "@/components/admin/users/UserManager";
import { useParams } from "next/navigation";

export default function Page() {
  const { id } = useParams();
  return <UserManager id={id as string} />;
}
