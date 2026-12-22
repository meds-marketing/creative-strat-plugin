// Probe a fresh Codex client. Never print identity data, provider errors or credentials.
import {spawn} from "node:child_process";
import {createInterface} from "node:readline";

const server = "creative-strat";
const child = spawn("codex", ["app-server"], {stdio:["pipe","pipe","ignore"]});
const lines = createInterface({input: child.stdout})[Symbol.asyncIterator]();
const timeout = setTimeout(() => child.kill(), 60000);
let id = 0;
let stage = "Codex startup";
child.on("error", () => child.stdout.destroy());
child.stdin.on("error", () => child.kill());
async function request(method, params) {
  child.stdin.write(JSON.stringify({jsonrpc:"2.0",id:++id,method,params})+"\n");
  for (;;) {
    const line = await lines.next();
    if (line.done) throw Error();
    const message = JSON.parse(line.value);
    if (message.id !== id || message.method) continue;
    if (message.error) throw Error();
    return message.result;
  }
}
try {
  await request("initialize",{clientInfo:{name:"meds_health",version:"1"},capabilities:{experimentalApi:true}});
  child.stdin.write('{"jsonrpc":"2.0","method":"initialized"}\n');
  stage = "session initialization";
  const {thread} = await request("thread/start",{ephemeral:true});
  stage = "tool discovery";
  const {data} = await request("mcpServerStatus/list",{serverName:server,threadId:thread.id});
  const entry = data.find(item => item.name === server);
  if (entry?.httpOrigin !== "https://creator.meds-marketing.com" || !entry.tools.cs_get_context || entry.toolsError) throw Error();
  stage = "authenticated context read";
  const result = await request("mcpServer/tool/call",{threadId:thread.id,server,tool:"cs_get_context",arguments:{}});
  if (result.isError || !result.structuredContent?.data?.actor?.userId) throw Error();
  console.log("Meds Marketing authenticated.",Object.keys(entry.tools).length,"tools discovered.");
  for (const tool of ["cs_get_workspace_competitors","cs_search_live_ads","cs_get_live_ad_preview"])
    console.log(tool,entry.tools[tool] ? "available" : "unavailable");
} catch {
  console.error("Meds Marketing check failed during",stage+". Check the endpoint and connection. For expired research access run codex mcp login creative-strat --scopes cs:read then retry.");
  process.exitCode = 1;
} finally {
  clearTimeout(timeout);
  child.stdin.end();
  child.kill();
}
