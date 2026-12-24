import{find,load}from"../_lib.js";const HEAD={"Access-Control-Allow-Origin":"*","Cache-Control":"public, max-age=3600",Vary:"Accept","Accept-Query":"text/plain"};export async function onRequestGet({request,env}){const url=new URL(request.url),q=(url.searchParams.get("q")||url.searchParams.get("query")||"").slice(0,300).trim(),json=/application\/json/i.test(request.headers.get("Accept")||"");if(!q)return new Response("Give the words to look for: /.well-known/search?q=research\n",{status:400,headers:{...HEAD,"Content-Type":"text/plain; charset=utf-8"}});const site=await load(env,request),hits=find(site,q);if(json)return new Response(JSON.stringify({query:q,results:hits.map(({p,score})=>({title:p.title,url:p.url,score:+score.toFixed(3),text:p.text}))},null,2),{headers:{...HEAD,"Content-Type":"application/json; charset=utf-8"}});const md=hits.length?hits.map(({p,score})=>`## ${p.title}

${p.url} (score: ${score.toFixed(3)})

${p.text}`).join("\n\n"):"Nothing on this page matches those words. The whole page as Markdown: "+site.url+"index.md";return new Response(`# Search results

${md}
`,{headers:{...HEAD,"Content-Type":"text/markdown; charset=utf-8"}})}
