let notes = [];
let idCounter = 1;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method === "GET" && pathname === "/notes") {
      return new Response(JSON.stringify(notes), {
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    if (request.method === "POST" && pathname === "/notes") {
      const body = await request.json();
      const newNote = { id: idCounter++, text: body.text };
      notes.push(newNote);

      return new Response(JSON.stringify(newNote), {
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }

    if (request.method === "DELETE" && pathname.startsWith("/notes/")) {
      const id = parseInt(pathname.split("/")[2]);
      notes = notes.filter(n => n.id !== id);
      return new Response("Deleted", { headers: corsHeaders });
    }

    return new Response("Not Found", { status: 404 });
  }
};