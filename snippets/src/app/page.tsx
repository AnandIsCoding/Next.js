import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function Home() {

  const snippets = await prisma.snippet.findMany();
  
  return (
    <div>
      <div className="flex justify-between">
        <h1 className="font-semibold text-lg">All Snippets</h1>
        <Link href='/snippet/new'><Button className="bg-black text-white cursor-pointer">new</Button></Link>
      </div>
      {/* snippet */}
      <div className="mt-14 flex flex-col gap-6 md:px-58">
          {
            snippets.length > 0 ? (
              snippets?.map((item,index)=>{
                return <div className=" border flex justify-between px-4 py-2  rounded-lg " key={item.id}>
                  <h3 className="pt-1">{item.title}</h3>
                  <Link href={`/snippet/${item.id}`}><Button className="bg-blue-600 text-white cursor-pointer ">View</Button></Link>
                </div>
              })
            ) : (
              <p>No Code Snippets Found</p>
            )
          }
      </div>
    </div>
  );
}
