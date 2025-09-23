// server page (app/snippet/[id]/page.tsx)
import { prisma } from '@/lib/prisma'
import EditSnippet from '@/components/EditSnippet'

export default async function EditPage({ params }: { params: { id: string } }) {
  const id = Number(params.id)
  const snippet = await prisma.snippet.findUnique({ where: { id } })

  // convert Prisma record to plain object
  // (Next does this automatically if it's serializable)
  return (
    <div className="absolute left-0 right-0 top-0">
      {snippet && <EditSnippet snippet={snippet} />}
    </div>
  )
}
