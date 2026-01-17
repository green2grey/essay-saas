import { FastifyReply, FastifyRequest } from "fastify";

export async function sseHandler(req: FastifyRequest, reply: FastifyReply, opts: {
  onMessage: (send: (evt: any) => void, close: () => void) => Promise<void> | void,
}) {
  reply.raw.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache, no-transform",
    "Connection": "keep-alive"
  });

  const send = (evt: any) => {
    reply.raw.write(`event: ${evt.type}\n`);
    reply.raw.write(`data: ${JSON.stringify(evt)}\n\n`);
  };

  const heartbeat = setInterval(() => {
    reply.raw.write(`event: heartbeat\n`);
    reply.raw.write(`data: {}\n\n`);
  }, 15000);

  const close = () => {
    clearInterval(heartbeat);
    reply.raw.end();
  };

  req.raw.on("close", close);

  await opts.onMessage(send, close);
}
