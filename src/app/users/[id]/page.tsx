interface PageProps{
    params:Promise<{
        id:string
    }>
}

export default async function Users({params}:PageProps) {
    const {id} = await params
    return (
    <main>
        <h1>User id:{id}</h1>
    </main>
  )
}
