interface pageProps{
    params:Promise<{
        id:string;
    }>
}

export default async function ProductDetails({params}:pageProps) {
    const {id} = await params;
    
    return(
        <main>
            <h1>Product Details</h1>
            <p>Product ID:{id}</p>
        </main>
    );
}