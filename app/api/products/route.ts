// Next.js App Router GET handler
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  // Fakestore API URL setup
  let url: string;
  if (category && category !== "") {
    // Correct category URL
    url = `https://fakestoreapi.com/products/category/${category}`;
  } else {
    // All products
    url = "https://fakestoreapi.com/products";
  }

  // Fetch data from Fakestore
  const res = await fetch(url, { cache: "no-store" });
  const data = await res.json();

  // Return Response object required by Next.js App Router
  return new Response(JSON.stringify(data), { status: 200 });
}

