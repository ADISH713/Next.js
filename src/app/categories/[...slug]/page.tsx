interface PageProps{
    params:Promise<{
        slug:string[];
    }>;
}
export default async function Categories({params}:PageProps) {
    const {slug} = await params;    

    return(
        <main>
            <h1>Categories</h1>
            <p>{slug.join(">")}</p>
        </main>
    )
}