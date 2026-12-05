import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const { url } = await request.json();

    try{
         const res = await fetch(  `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`);
        const shortUrl = await res.text();

        return NextResponse.json({ shortUrl });
    } catch {
        return  NextResponse.json(
            { error: "No se pudo acortar la URL"},
            { status: 500 }
        );
    }
    
}