import { Button } from '@/components/ui/button'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import React from 'react'
import { deleteSnippet } from '@/actions'

async function SnippetDetails({params}:{params:Promise<{id:string}>}) {
 const id = Number((await params).id)

 // By ID
const snippet = await prisma.snippet.findUnique({
  where: {
    id: id
  },
})

const handleDeleteSnippet = deleteSnippet.bind(null, id)


  return (
   <div className="mt-14   md:px-58">
    {
        snippet === null && <p>Snippet not found</p>
    }
            <div className='flex flex-col border p-5 rounded-md'>
                <section className='flex justify-between'>
                <h3 className="pt-1 mt-4 mb-4">{snippet?.title}</h3>
                <section className='flex gap-6'>
                    <Link href={`/snippet/${id}/edit`}><Button className="bg-blue-600 text-white cursor-pointer ">Edit</Button></Link>
                    <form action={handleDeleteSnippet}><Button type='submit' className="bg-red-600 text-white cursor-pointer ">Delete</Button></form>
                </section>
            </section>
            <pre className="px-14 py-6 bg-black/90 text-white rounded-md overflow-x-auto whitespace-pre-wrap">
  <code>
    {snippet?.code}
  </code>
</pre>

            </div>
     </div>
  )
}

export default SnippetDetails
