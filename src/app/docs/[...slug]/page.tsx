interface PageProps{
    params:Promise<{
        slug:string[];
    }>
}

export default async function Docs({params}:PageProps) {
    const {slug} = await params;
  return (
    <main>
        <h1>{slug.join("=>")}</h1>
    </main>
  )
}
