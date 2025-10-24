import { Prisma }  from "@/lib/db"

const Page = async () => {
  const users = await Prisma.user.findMany();
  return(
    <div> 
      {JSON.stringify(users, null, 2)}
    </div>
  );
}

export default Page;